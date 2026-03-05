// Lấy ra nội dung của một thẻ
// B1: Lấy ra phần tử đó

const headingElement = document.querySelector("#heading-1");
const heading2Element = document.querySelector("#heading-2");



// B2: Thông qua phần tử sẽ truy cập vào nội dung
console.log("textContent: ", headingElement.textContent);
console.log("innerText: ", heading2Element.innerHTML);

// Thêm class
contentElement.classList.add("content");

// Xóa class
contentElement.classList.romove("text");

bodyElement.classList.add("dark");

// Tạo 1 thẻ HTML bằng js
const divElement = document.createElement("div");
divElement.textContent = "Nội dung thẻ div";
divElement.setAttribute("class", "content");
divElement.setAttribute("id", "content");
// Gắn thẻ vừa tạo một vị trí cụ thể
bodyElement.append(divElement);


