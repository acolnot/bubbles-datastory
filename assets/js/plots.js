// turn every <div class="plot-frame" data-src="..."> into a window showing that chart file
document.querySelectorAll('.plot-frame').forEach(div => {
  const frame = document.createElement('iframe');
  frame.src = div.dataset.src;        // the chart file to display
  frame.loading = 'lazy';             // only load it when the reader scrolls near it
  div.appendChild(frame);
});