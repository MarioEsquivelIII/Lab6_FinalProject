# Cheesecake Factory Nutrition Explorer

## Overview
Our project 'Cheesecake Factory Nutrition Explorer' is an interactive data visualization site that we have built using D3.js. Using this site, users can explore the nutritional information of the different menu items at Cheesecake Factory and then find options tailored to their particular calorie and protein needs/goals. Through our site, users will be able to:
- filter menu items
- compare calories and protein via a scatterplot
- rank the top 10 items via a bar chart
- click any one item in order to see its complete nutrition details

## Team Members
- Shrutee Sangeeta Behera
- Mario Esquivel

## Technologies Used
- HTML
- CSS
- JavaScript
- D3.js (We used v7, loaded from: https://d3js.org/d3.v7.min.js)

## Prerequisites
1. An integrated developer environment installed on your desktop/computer (Visual Studio Code, Sublime, etc.)
2. A web browser installed on your desktop/computer (Google Chrome recommended)
3. An internet connection (required to load D3.js from an online link)
4. Either Python 3 installed on your desktop/computer or the Live Server extension for Visual Studio Code
5. Download and unzip the Lab6_FinalProject zip folder

**Please note:** Because the site loads its data from a CSV file, simply opening 'index.html' by double-clicking it will not work. You will need to run our site through a local server using Option 1 or 2 below.

## Running the Site

### Option 1: via Live Server (Visual Studio Code)
1. Open Visual Studio Code.
2. Go to 'File>Open Folder' and then select the 'Lab6_FinalProject-master' folder. This folder should contain 'index.html'.
3. If you don't have Live Server installed already, open the Extensions tab on Visual Studio Code (Shortcut: `Ctrl+Shift+X` on Windows or `Cmd+Shift+X` on Mac). Then, search for 'Live Server' by Ritwick Dey and click 'Install'.
4. Right-click 'index.html' in the file explorer and select 'Open with Live Server'. You can also click 'Go Live' in the bottom right corner of Visual Studio Code.
5. The website will open in your browser. This will usually be at http://127.0.0.1:5500.
6. In order to stop the server, you can click 'Port: 5500' in the bottom right corner of Visual Studio Code.

### Option 2: via Python HTTP Server
1. Open the terminal or command prompt on your laptop and use the 'cd' command to access the folder containing 'index.html': `cd path/to/Lab6_FinalProject/Lab6_FinalProject-master`
Note: We would recommend using the terminal of your integrated developer environment (i.e. Visual Studio Code).
2. When you're in the project folder, run the following command to start up the server: `python3 -m http.server 8080`
Note: If 'python3' isn't recognized on Windows, instead you can use `python -m http.server 8080`
3. After running the command above, your local server will be available at http://localhost:8080.
4. You can stop the server with the command `Ctrl+C` in your terminal.

### Troubleshooting
1. If the charts don't appear:
- Make sure you're viewing the page via Live Server or Python Server and not directly opening the file.
- Check that you're connected to the internet as well.
2. If 'Port 8080 is already in use': 
- run `python3 -m http.server 8000` and then go to http://localhost:8000.
3. If the page doesn't update after you change a file:
- try `Ctrl+Shift+R` on Windows or `Cmd+Shift+R` on Mac.

## Project Files
| File | Description |
| --- | --- |
| `index.html` | The main webpage defining the page layout, the filter controls, the statistics boxes and the chart areas. It also loads `style.css`, D3.js and `script.js`. |
| `style.css` | The page styling including the header, controls, statistics boxes, charts and footer. |
| `script.js` | The D3.js code. It loads and cleans the CSV data, applies the filters, calculates the statistics, draws the scatterplot and bar chart, and manages the clicking and highlighting. |
| `MyCheesecakeFactoryData.csv` | The dataset. It has one row per menu item and columns for nutrition facts including: calories, protein, fat, carbohydrates and sodium. |
| `CheesecakeFactoryDatasetReadMe.txt` | Background on the dataset provided via Canvas, including how to cite it. |

## Main Visualization Features
1. 'Calories vs. Protein' Scatterplot: Each menu item is shown as a point, colored by category (Food, Drinks or Add Ons). There is also a legend.
2. 'Top 10' Bar Chart: The top 10 matching items are shown, ranked by Protein, Calories or Protein per 100 Calories. The chart title and axis label will update based on the ranking chosen by you.
3. 'Food Category' Filter: This is a dropdown showing all categories, food, drinks or add ons.
4. 'Maximum Calories' Slider: This hides items that are above a calorie limit (0-3000 kcal).
5. 'Minimum Protein' Slider: This hides items below a protein amount (0-120 g).
6. Summary Statistics: This shows the number of matching items and their average calories and average protein. These values update as the filters change.
7. Hover Details: If you hover over a point or bar, you can see a tooltip with that item's nutrition information.
8. Click to select: By clicking a point or bar, that item gets highlighted in both charts while fading the other items. You can also see its category, calories, protein, fat, carbohydrates, sodium, and protein efficiency under 'Selected Menu Item'. You can click it again to deselect it.
9. 'Reset Filters' Button: This sets each filter back to its default and clears the selected item.

## Dataset Source
We used The Cheesecake Factory(TM) data, which is an unofficial dataset that was provided to us for Lab 6 in Georgia Tech CS 4460. This dataset was recreated from The Cheesecake Factory's nutrition PDF, which was downloaded in November 2026 from https://www.thecheesecakefactory.com at https://www.thecheesecakefactory.com/media/631/download?inline=.

**Please note:** Menu items without protein information aren't included in the visualization.
