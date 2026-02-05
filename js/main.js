document.getElementById('mainButton').addEventListener('click', function() {
	document.getElementById('mainTitle').textContent = 'Happy Valentine\'s Day!';
	document.getElementById('mainText').textContent = 'I hope this day brings you joy and reminds you of how special you are to me.';
	document.getElementById('mainImage').src = 'asset/love.png';
    document.getElementById('mainButton').textContent = 'Click me again';
	// Change button behavior for next click
	this.onclick = function() {
		// Create a temporary link to download the PDF
		var link = document.createElement('a');
		link.href = 'asset/love.pdf';
		link.download = 'love.pdf';
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};
});
