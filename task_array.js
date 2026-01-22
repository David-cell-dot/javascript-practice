let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "eleven", false]
console.log(numbers)
console.log(typeof (numbers))

//accessing array items
console.log(numbers[5])
console.log(numbers.at(5))
console.log(numbers.at(-1))

//length
console.log(numbers.length)

//slice
let numbers2 = numbers.slice(3.6)
console.log(numbers2)

//push
let names = ["david", "jane", "harry", "kizito"]
names.push(" jessica", "agness")
console.log(names)

//unshift
names.unshift("janefer"," boy")
console.log(names)

//pop
names.pop()
console.log(names)

//shift
names.shift()
console.log(names)

//sort
let fruits=["mango","pawpaw","pineaple","lemon"]
fruits.sort()
console.log(fruits)

let values=[10,4,6,19.200,23]
values.sort()
console.log(values)

//splice(start,delete_remove,add)
//splice remove
let y=[1,2,3,4,5,6,7,8,9]
y.splice(2,2)
console.log(y)

//splice to add elements
y.splice(2,0,100,200)
console.log(y)

//splice to replace elements
y.splice(2,2,300,400)
console.log(y)