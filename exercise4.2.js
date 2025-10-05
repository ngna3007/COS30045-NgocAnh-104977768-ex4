// Exercise 4.2: D3 Manipulation and Adding Elements

// Step 2: Apply style to HTML element using D3
d3.select("h1")
  .style("color", "green");

// Change h2 color as well
d3.select("h2")
  .style("color", "#2196F3")
  .style("font-family", "Georgia, serif");

// Style the info box heading
d3.select(".info-box h3")
  .style("color", "#1976D2");

// Step 3: Append an element using D3
d3.select("div")
  .append("p")
  .text("Purchasing a low energy consumption TV will help with your energy bills!")
  .style("font-weight", "bold")
  .style("color", "#27AE60")
  .style("padding", "10px")
  .style("background-color", "#E8F5E9")
  .style("border-radius", "5px");

// Append another paragraph to demonstrate selectAll
d3.selectAll(".content-container")
  .append("p")
  .text("This paragraph was added by D3 using selectAll!")
  .style("font-style", "italic")
  .style("color", "#E67E22");

// Step 4: Append an SVG rectangle using D3
d3.select("svg")
  .append("rect")
  .attr("x", 50)
  .attr("y", 50)
  .attr("width", 200)
  .attr("height", 30)
  .style("fill", "green");

// Add more rectangles to demonstrate D3 capabilities
d3.select("svg")
  .append("rect")
  .attr("x", 50)
  .attr("y", 100)
  .attr("width", 150)
  .attr("height", 30)
  .style("fill", "#2196F3");

d3.select("svg")
  .append("rect")
  .attr("x", 50)
  .attr("y", 150)
  .attr("width", 250)
  .attr("height", 30)
  .style("fill", "#E67E22");

// Add text labels for the rectangles
d3.select("svg")
  .append("text")
  .attr("x", 260)
  .attr("y", 70)
  .text("LED TV - Efficient")
  .style("font-size", "14px")
  .style("font-family", "Arial")
  .style("fill", "#333");

d3.select("svg")
  .append("text")
  .attr("x", 210)
  .attr("y", 120)
  .text("LCD TV - Moderate")
  .style("font-size", "14px")
  .style("font-family", "Arial")
  .style("fill", "#333");

d3.select("svg")
  .append("text")
  .attr("x", 310)
  .attr("y", 170)
  .text("Plasma TV - High Consumption")
  .style("font-size", "14px")
  .style("font-family", "Arial")
  .style("fill", "#333");

// Add a title to the SVG
d3.select("svg")
  .append("text")
  .attr("x", 300)
  .attr("y", 25)
  .attr("text-anchor", "middle")
  .text("Simple TV Energy Consumption Comparison")
  .style("font-size", "16px")
  .style("font-family", "Arial")
  .style("font-weight", "bold")
  .style("fill", "#2C3E50");

console.log("D3 elements have been added successfully!");
