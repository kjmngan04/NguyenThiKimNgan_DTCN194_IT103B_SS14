// Lấy ra phần tử có id và heading-1
// getElmById: Hay sử dụng khi lấy ra 1 phần tử có id duy nhất
console.log(document.getElementById("heading-1"));

// Lấy ra danh scah tất cả tất cả các thẻ h1
console.log(document.getElementsByTagName("h1"));

// Lấy ra phần tử có Id là heading-2
console.log(document.querySelector("#heading-2"));

// Lấy ra danh sách các thẻ p
console.log(document.querySelectorAll(".paragraph"));

console.log(document.querySelectorAll("input[type='checkbox']"));

