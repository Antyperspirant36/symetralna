export default function draw(line1Points, line2Points) {
	try {
		const trace1 = {
			x: line1Points.map((p) => p.x),
			y: line1Points.map((p) => p.y),
			type: 'scatter',
			mode: 'lines',
			name: 'Odcinek AB',
		};

		const trace2 = {
			x: line2Points.map((p) => p.x),
			y: line2Points.map((p) => p.y),
			type: 'scatter',
			mode: 'lines',
			name: 'Symetralna',
		};

		const data = [trace1, trace2];

		const layout = {
			width: 600,
			height: 600,
			xaxis: { range: [-30, 30] },
			yaxis: { range: [-30, 30], scaleratio: 1, scaleanchor: 'x' },
		};

		Plotly.newPlot('plot', data, layout);
	} catch (err) {
		console.error(err);
	}
}
