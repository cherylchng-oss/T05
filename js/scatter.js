d3.csv("data/Ex5_TV_energy.csv").then(data => {
  data.forEach(d => { d.energy_consumpt=+d.energy_consumpt; d.star2=+d.star2; });

  const width=500, height=300;
  const margin={top:40,right:40,bottom:60,left:70};
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const svg = d3.select("#scatter").append("svg").attr("width",width).attr("height",height);

  const x = d3.scaleLinear().domain(d3.extent(data,d=>d.star2)).nice()
    .range([margin.left, width - margin.right]);
  const y = d3.scaleLinear().domain([0,d3.max(data,d=>d.energy_consumpt)]).nice()
    .range([height - margin.bottom, margin.top]);

  svg.append("g").attr("transform",`translate(0,${height-margin.bottom})`).call(d3.axisBottom(x));
  svg.append("g").attr("transform",`translate(${margin.left},0)`).call(d3.axisLeft(y));

  // centered labels (relative to plot area)
  svg.append("text")
    .attr("x", margin.left + innerW/2).attr("y", height-12)
    .attr("text-anchor","middle").text("Star Rating (Energy Efficiency)");

  svg.append("text")
    .attr("transform","rotate(-90)")
    .attr("x", -(margin.top + innerH/2)).attr("y", 18)
    .attr("text-anchor","middle").text("Energy Consumption (kWh/year)");

  svg.selectAll("circle").data(data).enter().append("circle")
    .attr("cx",d=>x(d.star2)).attr("cy",d=>y(d.energy_consumpt))
    .attr("r",3).style("fill","#1f77b4").style("opacity",0.7);
});
