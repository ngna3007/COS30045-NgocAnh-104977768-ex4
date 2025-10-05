// Exercise 4.3-4.7: Complete D3 Bar Chart
// This file combines all exercises from 4.3 to 4.7

// Exercise 4.3: D3 Setup
// Step 2: Create responsive SVG container with viewBox
const svg = d3.select(".responsive-svg-container")
    .append("svg")
    .attr("viewBox", "0 0 1200 600")
    .style("border", "1px solid #ddd");

// Exercise 4.4: Load data from CSV
d3.csv("data/tvBrandCount.csv", d => {
    // Step 2: Convert data types - count should be a number
    return {
        brand: d.brand,
        count: +d.count  // Convert string to number
    };
}).then(data => {
    // Step 3: Log data information to console
    console.log("Data loaded:", data);
    console.log("Number of brands:", data.length);
    console.log("Maximum count:", d3.max(data, d => d.count));
    console.log("Minimum count:", d3.min(data, d => d.count));
    console.log("Extent (min, max):", d3.extent(data, d => d.count));

    // Sort data by count in descending order
    data.sort((a, b) => b.count - a.count);
    console.log("Data sorted by count:", data);

    // Call the function to create the bar chart
    createBarChart(data);

}).catch(error => {
    console.error("Error loading data:", error);
    alert("Error loading data. Make sure you're running a local server (e.g., Live Server extension in VS Code) and the data file exists at data/tvBrandCount.csv");
});

// Exercise 4.5-4.7: Create the complete bar chart
const createBarChart = (data) => {

    // Chart dimensions and margins
    const margin = {top: 40, right: 40, bottom: 60, left: 150};
    const width = 1200 - margin.left - margin.right;
    const height = 600 - margin.top - margin.bottom;

    // Exercise 4.6: Add scales

    // Step 1: Linear scale for count data (x-axis)
    const xScale = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.count)])
        .range([0, width]);

    // Step 2: Band scale for categorical data (y-axis)
    const yScale = d3.scaleBand()
        .domain(data.map(d => d.brand))
        .range([0, height])
        .padding(0.2);  // Add padding between bars

    // Create a group element for the chart with margins
    const chartGroup = svg.append("g")
        .attr("transform", `translate(${margin.left}, ${margin.top})`);

    // Exercise 4.7: Add groups for bars and labels
    // Step 2: Create groups that will contain both bars and labels
    const barAndLabel = chartGroup
        .selectAll("g")
        .data(data)
        .join("g")
        .attr("transform", d => `translate(0, ${yScale(d.brand)})`);

    // Step 3: Add rectangles (bars) to each group
    barAndLabel
        .append("rect")
        .attr("class", "bar")
        .attr("x", 0)
        .attr("y", 0)
        .attr("width", d => xScale(d.count))
        .attr("height", yScale.bandwidth())
        .attr("fill", "#2196F3")
        .attr("rx", 4)  // Rounded corners
        // Add hover effects
        .on("mouseover", function(event, d) {
            d3.select(this)
                .transition()
                .duration(200)
                .attr("fill", "#1976D2")
                .attr("transform", "translateX(5)");
        })
        .on("mouseout", function(event, d) {
            d3.select(this)
                .transition()
                .duration(200)
                .attr("fill", "#2196F3")
                .attr("transform", "translateX(0)");
        });

    // Step 3: Add brand labels (category text)
    barAndLabel
        .append("text")
        .attr("class", "brand-label")
        .text(d => d.brand)
        .attr("x", -10)
        .attr("y", yScale.bandwidth() / 2)
        .attr("dy", "0.35em")
        .attr("text-anchor", "end")
        .style("font-family", "sans-serif")
        .style("font-size", "14px")
        .style("font-weight", "600")
        .style("fill", "#333");

    // Step 3: Add count labels (numerical values)
    barAndLabel
        .append("text")
        .attr("class", "count-label")
        .text(d => d.count)
        .attr("x", d => xScale(d.count) + 10)
        .attr("y", yScale.bandwidth() / 2)
        .attr("dy", "0.35em")
        .style("font-family", "sans-serif")
        .style("font-size", "13px")
        .style("font-weight", "700")
        .style("fill", "#2196F3");

    // Add chart title
    svg.append("text")
        .attr("x", 600)
        .attr("y", 25)
        .attr("text-anchor", "middle")
        .style("font-size", "20px")
        .style("font-weight", "bold")
        .style("fill", "#333")
        .text("TV Brand Distribution in Energy Rating Database");

    // Add x-axis label
    svg.append("text")
        .attr("x", 600)
        .attr("y", height + margin.top + 50)
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .style("fill", "#666")
        .text("Number of TV Models");

    // Add y-axis label
    svg.append("text")
        .attr("transform", "rotate(-90)")
        .attr("x", -(height / 2 + margin.top))
        .attr("y", 20)
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .style("fill", "#666")
        .text("Brand");

    console.log("Bar chart created successfully!");
};
