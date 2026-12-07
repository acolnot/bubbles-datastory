// turn every <div class="plot-frame" data-src="..."> into a window showing that chart file
document.querySelectorAll('.plot-frame').forEach(div => {
  const frame = document.createElement('iframe');
  frame.src = div.dataset.src; //chart file to display
  frame.loading = 'lazy'; // only load it when the reader scrolls near it
  // once the chart has loaded, remove the default page margin around it
  frame.addEventListener('load', () => {
    frame.contentDocument.body.style.margin = '0';
  });
  div.appendChild(frame);
});