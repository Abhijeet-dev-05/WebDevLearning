// // // const element1 = document.createElement('h1');
// // // element1.textContent = "Hello Coder Army";
// // // element1.className = 'element';
// // // element1.id = 'first';
// // // element1.style.fontSize="30px";
// // // element1.style.backgroundColor = "orange";
// // // element1.style.color = "white";

// // // const element2 = document.createElement('h2');
// // // element2.textContent = "Strike is Launched";
// // // element2.className = 'element';
// // // element2.id = 'second';
// // // element2.style.fontSize="20px";
// // // element2.style.backgroundColor = "pink";
// // // element2.style.color = "green";


// // // const parent=document.getElementById('root')
// // // parent.append(element1)
// // // parent.append(element2)

// //Custom React
// // const React = {
// //     createElement: function (tag, attribute, children) {
// //         const element = document.createElement(tag)
// //         element.textContent = children
// //         for (let key in attribute) {
// //             if (key == 'style') {
// //                 Object.assign(element.style, attribute.style)
// //             }
// //             else {
// //                 element[key] = attribute[key]
// //             }
// //         }
// //         return element
// //     }
// // }

// // const ReactDom={
// //     render:function(children,parent){
// //         parent.append(children)
// //     }
// // }




// const element1 = React.createElement("h1", { className: "element", id: "first", style: { fontSize: "30px", backgroundColor: "orange", color: "white" } }, "Hello Coder Army");
// const element2 = React.createElement('h2', { className: "element", id: "second", style: { fontSize: "20px", backgroundColor: "pink", color: "green" } }, "Strike is launched");


// // console.log(element1)


// // const parent = document.getElementById('root')
// // ReactDOM.render(element1,parent)
// // ReactDOM.render(element2,parent)

// const div=React.createElement('div',null,element1,element2)

// const root=ReactDOM.createRoot(document.getElementById('root'))
// root.render(div)