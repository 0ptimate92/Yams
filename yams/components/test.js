const array = [1,2,3];

const newArray = array.map((e) => {
	if (e === 1) return Math.floor(Math.random() * 6) + 1;
	return e;
});
console.log(newArray);