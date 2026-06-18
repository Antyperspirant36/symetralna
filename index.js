import draw from './drawGraph.js';
('use strict');

class Point {
	constructor(x, y) {
		this.x = x;
		this.y = y;
	}
}

const pointFromText = (text) => {
	const coords = text
		.split(',')
		.map((el) => parseFloat(el.trim()))
		.slice(0, 2);
	return new Point(...coords);
};

const middlePoint = (p1, p2) => new Point((p1.x + p2.x) / 2, (p1.y + p2.y) / 2);

document.getElementById('form').onsubmit = function (event) {
	event.preventDefault();

	const A = pointFromText(document.getElementById('p1').value);
	const B = pointFromText(document.getElementById('p2').value);
	const S = middlePoint(A, B);

	let line1Points, line2Points;
	const minX = -50;
	const maxX = 50;

	if (B.x - A.x === 0) {
		line1Points = [new Point(A.x, minX), new Point(A.x, maxX)];
		line2Points = [new Point(minX, S.y), new Point(maxX, S.y)];
	} else if (B.y - A.y === 0) {
		line1Points = [new Point(minX, A.y), new Point(maxX, A.y)];
		line2Points = [new Point(S.x, minX), new Point(S.x, maxX)];
	} else {
		const slope = (B.y - A.y) / (B.x - A.x);
		const symmetrical = -1 / slope;

		const bSlope = A.y - slope * A.x;
		const bSymmetrical = S.y - symmetrical * S.x;

		line1Points = [new Point(minX, slope * minX + bSlope), new Point(maxX, slope * maxX + bSlope)];

		line2Points = [
			new Point(minX, symmetrical * minX + bSymmetrical),
			new Point(maxX, symmetrical * maxX + bSymmetrical),
		];

		document.getElementById('result').textContent =
			`y = ${math.format(math.fraction(B.x - A.x, -(B.y - A.y)), { fraction: 'ratio' })} x ${bSymmetrical >= 0 ? '+' : '-'} ${Math.abs(bSymmetrical)}`;
	}

	draw(line1Points, line2Points);
};
