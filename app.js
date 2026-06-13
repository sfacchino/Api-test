const API_URL = "https://overfast-api.tekrop.fr/";
const content = document.querySelector("main");
const form = document.querySelector("form");

document.addEventListener("DOMContentLoaded", () => {
	load();
});
async function load() {
	const response = await fetch(API_URL + "heroes");
	const data = await response.json();
	console.log(data);
	for (let i = 0; i < data.length; i++) {
		const newdiv = document.createElement("div");
		const img = document.createElement("img");
		const newh2 = document.createElement("h2");
		const newh3 = document.createElement("h3");
		const newdiv2 = document.createElement("div");

		newh2.textContent = data[i].name;
		newh3.textContent = data[i].role;

		newdiv2.classList.add("display");
		newdiv.classList.add("display2");

		img.setAttribute("src", data[i].portrait);

		content.appendChild(newdiv);
		newdiv.append(img, newdiv2);
		newdiv2.append(newh2, newh3);
	}
}

form.addEventListener("submit", (e) => {
	e.preventDefault();

	let data = new FormData(form);
	let test = data.get("test");
	let role = data.get("role");
	test1(test, role);
});

function test1(test, role) {
	if (test !== "") {
		search("heroes/" + test);
	} else if (role !== "") {
        search2("heroes?role=" + role);
	}
}


async function search(name) {
	content.innerHTML = "";
	const response = await fetch(API_URL + name);
	const data = await response.json();
	console.log(data);

    
    const newdiv = document.createElement("div");
	const img = document.createElement("img");
	const newh2 = document.createElement("h2");
	const newh3 = document.createElement("h3");
	const newdiv2 = document.createElement("div");

	newh2.textContent = data.name;
	newh3.textContent = data.role;

	newdiv2.classList.add("display");
	newdiv.classList.add("display2");

	img.setAttribute("src", data.portrait);

	content.appendChild(newdiv);
	newdiv.append(img, newdiv2);
	newdiv2.append(newh2, newh3);
}

async function search2(name) {
	content.innerHTML = "";
	const response = await fetch(API_URL + name);
	const data = await response.json();
	console.log(data);

    for(let i = 0; i < data.length; i++) {
    const newdiv = document.createElement("div");
	const img = document.createElement("img");
	const newh2 = document.createElement("h2");
	const newh3 = document.createElement("h3");
	const newdiv2 = document.createElement("div");

	newh2.textContent = data[i].name;
	newh3.textContent = data[i].role;

	newdiv2.classList.add("display");
	newdiv.classList.add("display2");

	img.setAttribute("src", data[i].portrait);

	content.appendChild(newdiv);
	newdiv.append(img, newdiv2);
	newdiv2.append(newh2, newh3);
    }
}
