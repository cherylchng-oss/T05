d3.csv("data/Ex5_ARE_Spot_Prices.csv").then(rows=>{
  rows.forEach(d=>{ d.Year=+d.Year; d.AvgPrice=+d["Average Price (notTas-Snowy)"]; });

  const width=500, height=300;
  const margin={top:40,right:40,bottom:60,left:70};
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const svg = d3.select("#line").append("svg").attr("width",width).attr("height",height);

  const x = d3.scaleLinear().domain(d3.extent(rows,d=>d.Year))
    .range([margin.left,width-margin.right]);
  const y = d3.scaleLinear().domain([0,d3.max(rows,d=>d.AvgPrice)]).nice()
    .range([height-margin.bottom,margin.top]);

  svg.append("g").attr("transform",`translate(0,${height-margin.bottom})`)
    .call(d3.axisBottom(x).tickFormat(d3.format("d")));
  svg.append("g").attr("transform",`translate(${margin.left},0)`)
    .call(d3.axisLeft(y));

  svg.append("text")
    .attr("x", margin.left + innerW/2).attr("y", height-12)
    .attr("text-anchor","middle").text("Year");

  svg.append("text")
    .attr("transform","rotate(-90)")
    .attr("x", -(margin.top + innerH/2)).attr("y", 18)
    .attr("text-anchor","middle").text("Price ($/MWh)");

  const line = d3.line().x(d=>x(d.Year)).y(d=>y(d.AvgPrice));
  svg.append("path").datum(rows).attr("fill","none").attr("stroke","#e83e8c").attr("stroke-width",2).attr("d",line);
});
