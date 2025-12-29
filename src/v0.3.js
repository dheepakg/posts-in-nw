// set the dimensions and margins of the graph
let margin = {top: 1000, right: 300, bottom: 300, left: 400},
  width = 2000 - margin.left - margin.right,
  height = 2000 - margin.top - margin.bottom;

let radius = {blog: 10, category: 8, tags: 6, post: 10, cat_circle: 60, tag_circle: 100, post_circle: 150};

let center_point = {x: 750, y: 400};

let coloring = {blog: "steelblue", category: "black", tags: "grey", post: "lightblue"};

// append the svg object to the body of the page
let svg = d3.select(".canvas")
.append("svg")
  .attr("width", width + margin.left + margin.right)
  .attr("height", height + margin.top + margin.bottom)
// .append("g")
//   .attr("transform",
//         "translate(" + margin.left + "," + margin.top + ")");


d3.json("./data/source4.json").then((data) => {

  let count_categories = 0;
  let count_tags = 0;
  let count_posts = 0

  for (let i = 0; i < data.nodes.length; i++) {
    console.log(data.nodes[i]['type']);
    if (data.nodes[i]['type'] === 'category') {
      count_categories = count_categories + 1;
    } else if (data.nodes[i]['type'] === 'tags') {
      count_tags = count_tags + 1;
    } else if (data.nodes[i]['type'] === 'post') {
      count_posts = count_posts + 1;
    }
  }
  console.log(count_categories, count_tags, count_posts); 

  // Create nodes
  let blog = svg.append('circle')
                  .attr("r", radius.blog)
                  .attr("cx", center_point.x)
                  .attr("cy", center_point.y)
                  .attr("fill", coloring.blog);

  let cat_cir = svg.append('circle')
                  .attr("r", radius.cat_circle)
                  .attr("cx", center_point.x)
                  .attr("cy", center_point.y)
                  .attr("fill", "none")
                  .attr('stroke', 'lightgrey')
                  .attr('stroke-width', 1);

  let tag_cir = svg.append('circle')
                  .attr("r", radius.tag_circle)
                  .attr("cx", center_point.x)
                  .attr("cy", center_point.y)
                  .attr("fill", "none")
                  .attr('stroke', 'lightgrey')
                  .attr('stroke-width', 1);

  let post_cir = svg.append('circle')
                  .attr("r", radius.post_circle)
                  .attr("cx", center_point.x)
                  .attr("cy", center_point.y)
                  .attr("fill", "none")
                  .attr('stroke', 'lightgrey')
                  .attr('stroke-width', 1);


  for (let i = 0; i < data.nodes.length; i++) {
    if (data.nodes[i]['type'] === 'category') {
      // plot for circle
      var x_calc = center_point.x + (radius.cat_circle * 1) * Math.cos(2* Math.PI * ( i) / count_categories);
      var y_calc = center_point.y + (radius.cat_circle * 1) * Math.sin(2*  Math.PI * ( i) / count_categories);
      console.log(x_calc, y_calc);
      let category = svg.append('circle')
                  .attr("r", radius.category)
                  .attr("cx", x_calc)
                  .attr("cy", y_calc)
                  .attr("fill", coloring.category);
    } else if (data.nodes[i]['type'] === 'tags') {
      // plot for circle
      var x_calc = center_point.x + (radius.tag_circle * 1) * Math.cos(2* Math.PI * ( i) / count_tags);
      var y_calc = center_point.y + (radius.tag_circle * 1) * Math.sin(2*  Math.PI * ( i) / count_tags);
      console.log(x_calc, y_calc);
      let tag = svg.append('circle')
                  .attr("r", radius.tags)
                  .attr("cx", x_calc)
                  .attr("cy", y_calc)
                  .attr("fill", coloring.tags);
    } else if (data.nodes[i]['type'] === 'post') {
      // plot for circle
      var x_calc = center_point.x + (radius.post_circle * 1) * Math.cos(2* Math.PI * ( i) / count_posts);
      var y_calc = center_point.y + (radius.post_circle * 1) * Math.sin(2*  Math.PI * ( i) / count_posts);
      console.log(x_calc, y_calc);
      let tag = svg.append('circle')
                  .attr("r", radius.post)
                  .attr("cx", x_calc)
                  .attr("cy", y_calc)
                  .attr("fill", coloring.post);
    }
  }

  
})