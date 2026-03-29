// // console.log('Hello World')

const newelement=document.createElement('h2')
newelement.style.color='pink'
newelement.textContent='Hello World'
newelement.id='second'

const element=document.getElementById('first')
element.style.color='orange'
element.after(newelement)

// const list1=document.createElement('li')
// list1.textContent='Milk'

// const list2=document.createElement('li')
// list2.textContent='Cake'

// const list3=document.createElement('li')
// list3.textContent='Paneer'

// const res=document.getElementById('ul')
// res.append(list1)//sabase peeche
// res.append(list2)
// res.prepend(list3)//sabase agge


// console.log(res.children[1])

const res=document.getElementById('ul')
const fragment=document.createDocumentFragment()
const arr = ["Milk", "Halwa", "Paneer","tofu","Tea"];

for(let item of arr){
    const elem=document.createElement('li')
    elem.textContent=item
    fragment.append(elem)
}

res.append(fragment)//Best method for the ui showing....

const hl=document.getElementById('second')
hl.remove()


//**Diff b/w textcontent and innerhtml:>>link wala example(image link) isme kya hota hai
//                                          innerhtml wala link open kar dega and textcontent wala link open nahi karega
    
