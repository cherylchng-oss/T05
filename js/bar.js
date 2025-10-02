d3.csv("data/Ex5_TV_energy_55inchtv_byScreenType.csv").then(rows=>{
  rows.forEach(d=> d.Mean = +d["Mean(Labelled energy consumption (kWh/year))"]);

  const width=500, height=300;
  const margin={top:40,right:150,bottom:60,left:70};
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const svg = d3.select("#bar").append("svg").attr("width",width).attr("height",height);

  const x = d3.scaleBand().domain(rows.map(d=>d.Screen_Tech))
    .range([margin.left, width-margin.right]).padding(0.3);
  const y = d3.scaleLinear().domain([0,d3.max(rows,d=>d.Mean)]).nice()
    .range([height-margin.bottom, margin.top]);

  const color = d3.scaleOrdinal()
    .domain(rows.map(d=>d.Screen_Tech))
    .range(["#1f77b4","#ff7f0e","#2ca02c"]);

  svg.append("g").attr("transform",`translate(0,${height-margin.bottom})`).call(d3.axisBottom(x));
  svg.append("g").attr("transform",`translate(${margin.left},0)`).call(d3.axisLeft(y));

  svg.append("text")
    .attr("x", margin.left + innerW/2).attr("y", height-12)
    .attr("text-anchor","middle").text("Screen Technology");

  svg.append("text")
    .attr("transform","rotate(-90)")
    .attr("x", -(margin.top + innerH/2)).attr("y", 18)
    .attr("text-anchor","middle").text("Mean Energy Consumption (kWh/year)");

  svg.selectAll("rect").data(rows).enter().append("rect")
    .attr("x",d=>x(d.Screen_Tech)).attr("y",d=>y(d.Mean))
    .attr("width",x.bandwidth()).attr("height",d=>height-margin.bottom-y(d.Mean))
    .attr("fill",d=>color(d.Screen_Tech));

  // legend inside top-right (no clipping)
  const legend = svg.append("g").attr("transform",`translate(${width-margin.right+20},${margin.top})`);
  rows.forEach((d,i)=>{
    const g = legend.append("g").attr("transform",`translate(0,${i*20})`);
    g.append("rect").attr("width",12).attr("height",12).attr("fill",color(d.Screen_Tech));
    g.append("text").attr("x",18).attr("y",10).style("font-size","12px").text(d.Screen_Tech);
  });
});
