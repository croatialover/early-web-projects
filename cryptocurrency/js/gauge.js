var svg = d3.select("#gauge"),
  width = +svg.attr("width"),
  height = +svg.attr("height");

var value = $('.promo__bottom-quan').text();  // set the initial value
var maxValue = 100;  // set the maximum value
var minValue = 0;  // set the minimum value

var bg = svg.append("svg:image")
  .attr("xlink:href", "images/bg.svg")  // make sure the file path is correct
  .attr("width", 221)  // set the width of the background image
  .attr("height", 125)  // set the height of the background image
  .attr("x", 0)  // set the x-position of the background image to the left corner of the SVG
  .attr("y", (height - 125) / 2);

var arrow = svg.append("svg:image")
  .attr("xlink:href", "images/arrow.svg")  // make sure the file path is correct
  .attr("width", 96)  // set the width of the arrow image
  .attr("height", 71)  // set the height of the arrow image
  .attr("x", 55)  // set the x-position of the arrow image to the center of the SVG
  .attr("y", 55)  // set the y-position of the arrow image to the bottom of the SVG
  .attr("transform", function () {
    var rotation = (value - minValue) / (maxValue - minValue) * 210 - 105;
    return "rotate(" + rotation + "," + (55 + 48) + "," + (30 + 71) + ")";
  });

var updateGauge = function (value) {
  arrow.transition()
    .duration(100)
    .ease(d3.easeExp)
    .attr("transform", function () {
      var rotation = (value - minValue) / (maxValue - minValue) * 210 - 105;
      return "rotate(" + rotation + "," + (55 + 48) + "," + (30 + 71) + ")";
    });
};

var currentValue = value;
setInterval(function () {
  var newValue = $('.promo__bottom-quan').text();  // get the new value from an API
  if (newValue !== currentValue) {  // check if the value has changed
    currentValue = newValue;
    updateGauge(currentValue);
  }
}, 1000);

updateGauge(currentValue);