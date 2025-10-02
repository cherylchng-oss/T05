d3.csv("data/Ex5_TV_energy_Allsizes_byScreenType.csv").then(rows=>{
  rows.forEach(d=>{
    d.Screen_Tech = (d.Screen_Tech||"").trim();
    d.Mean = +d["Mean(Labelled energy consumption (kWh/year))"];
  });

  const width=500, height=300;
  const radius = Math.min(width, height)/2 - 40;

  const svg = d3.select("#donut").append("svg").attr("width",width).attr("height",height)
    .append("g").attr("transform",`translate(${width/2},${height/2})`);

  const color = d3.scaleOrdinal().domain(rows.map(d=>d.Screen_Tech))
    .range(["#1f77b4","#ff7f0e","#2ca02c"]);

  const pie = d3.pie().value(d=>d.Mean);
  const arc = d3.arc().innerRadius(90).outerRadius(radius);

  svg.selectAll("path").data(pie(rows)).enter().append("path")
    .attr("d",arc).attr("fill",d=>color(d.data.Screen_Tech))
    .style("stroke","white").style("stroke-width","2px");

  // legend placed INSIDE top-left of the svg so nothing gets clipped
  const total = d3.sum(rows.map(d=>d.Mean));
  const legend = svg.append("g")
    .attr("transform",`translate(${-width/2 + 12},${-height/2 + 12})`); // top-left corner

  rows.forEach((d,i)=>{
    const pct = ((d.Mean/total)*100).toFixed(1);
    const g = legend.append("g").attr("transform",`translate(0,${i*20})`);
    g.append("rect").attr("width",12).attr("height",12).attr("fill",color(d.Screen_Tech));
    g.append("text").attr("x",18).attr("y",10).style("font-size","12px")
      .text(`${d.Screen_Tech}: ${pct}% (${Math.round(d.Mean)})`);
  });
});
