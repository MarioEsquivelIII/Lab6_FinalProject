let allData = [];
let selectedId = null
const color = d3.scaleOrdinal().domain(["Food", "Drinks", "Add Ons"]).range(["#38745f", "#547fbd", "#c49a52"]);

const labels = {
    protein:"Protein (g)",
    calories:"Calories (kcal)",
    efficiency:"Protein per 100 Calories (g)"
};

d3.csv("MyCheesecakeFactoryData.csv", (d, i) => ({
    id:i,
    item:d.Item.trim(),
    category:d.TopLabel.trim(),
    label:d.Label,
    calories:+d.Calories,
    protein:d.Protein.trim() === "" ? NaN : +d.Protein,
    fat:+d["Total Fat"],
    carbs:+d["Total Carbs"],
    sodium:+d.Sodium,
    efficiency:+d.Calories > 0 ? +d.Protein / +d.Calories * 100 : null
})).then(data =>{
    allData = data.filter(d => Number.isFinite(d.protein));

    d3.select('#legend').selectAll("span").data(color.domain()).join("span").style('color', d => color(d)).text(d => "● " +d);
    
    update();
})

const get = id => document.getElementById(id);

function update(){
    const category = get("category").value;
    const calories = +get("calories").value;
    const protein = +get("protein").value;

    const data = allData.filter(d => (category === "All" || d.category === category) && d.calories <= calories && d.protein >= protein);

    if (!data.some(d => d.id === selectedId)) selectedId = null;

    get("calorieValue").textContent = calories;
    get("proteinValue").textContent = protein;
    get("itemCount").textContent = data.length;
    get("averageCalories").textContent = data.length ? Math.round(d3.mean(data,d=>d.calories)) : "-";
    get("averageProtein").textContent = data.length ? d3.mean(data,d=>d.protein).toFixed(1) + "g":"-";

    scatterplot(data);
    barchart(data);
    highlight();
}

function scatterplot(data){
    const svg = d3.select("#scatterplot").attr('viewBox', '0 0 620 440');
    svg.selectAll("*").remove();

    const x = d3.scaleLinear().domain([0,3000]).range([60,590]);
    const y = d3.scaleLinear().domain([0,120]).range([380,20]);

    svg.append("g").attr("transform", "translate(0,380)").call(d3.axisBottom(x));
    svg.append("g").attr("transform", "translate(60,0)").call(d3.axisLeft(y));

    svg.append("text").attr("x",325).attr("y",425).attr("text-anchor","middle").text("Calories (kcal)");

    svg.append("text").attr("transform", "translate(15,200) rotate(-90)").attr("text-anchor", "middle").text("Protein (g)");

    interactions(svg.selectAll("circle").data(data).join("circle").attr("cx",d=>x(d.calories)).attr("cy",d=>y(d.protein)).attr("r",5).attr("fill",d=>color(d.category)));
}

function barchart(data){
    const metric = get("ranking").value;
    const top = data.filter(d=>Number.isFinite(d[metric])).sort((a,b) => b[metric] - a[metric]).slice(0,10);

    get("barTitle").textContent = "Top 10 by " + labels[metric];
    

    const svg = d3.select("#barchart").attr('viewBox', '0 0 620 440');
    svg.selectAll("*").remove();


    const x = d3.scaleLinear().domain([0,d3.max(top,d=>d[metric]) || 1]).range([210,590]).nice();
    const y = d3.scaleBand().domain(top.map(d=>d.id)).range([20,380]).padding(0.2);

    svg.append("g").attr("transform", "translate(0,380)").call(d3.axisBottom(x).ticks(5));
    svg.append("g").attr("transform", "translate(210,0)").call(d3.axisLeft(y).tickFormat(id=>top.find(d=>d.id === id).item.slice(0,28)));

    svg.append("text").attr("x",400).attr("y",425).attr("text-anchor","middle").text(labels[metric]);


    interactions(svg.selectAll(".bar").data(top).join("rect").attr("class", "bar").attr("x",210).attr("y",d=>y(d.id)).attr("width",d=>x(d[metric]) - 210).attr("height", y.bandwidth()).attr("fill", d=> color(d.category)));
}

function details(d){
    return `${d.item} 
    Category: ${d.category} 
    Calories: ${d.calories} kcal 
    Protein: ${d.protein} g
    Fat: ${d.fat} g
    Carbs: ${d.carbs} g
    Sodium: ${d.sodium} mg
    Protein Efficiency: ${d.efficiency?.toFixed(2) ?? "N/A"} g/100 kcal`;
}

function interactions(marks) {
    marks.append("title").text(details);

    marks.on("click", (event,d) =>{
        selectedId = selectedId === d.id ? null : d.id;
        highlight();
    });
}

function highlight(){
    d3.selectAll("#scatterplot circle, #barchart .bar").attr("opacity", d=>selectedId === null || d.id === selectedId ? 0.8 : 0.2).attr(
        "stroke", d=>d.id === selectedId ? "black" : "none").attr("stroke-width", 2);

    const selected = allData.find(d=>d.id === selectedId);
    get("selectedItem").textContent = selected ? details(selected) : "Click a point or bar to explore its nutritional information."
}

d3.selectAll("#category, #ranking").on("change", update);
d3.selectAll("#calories, #protein").on("input", update);

get("reset").onclick = () => {
    get("category").value = "All";
    get("calories").value = 3000;
    get("protein").value = 0;
    get("ranking").value = "protein";
    selectedId = null;
    update();
}

