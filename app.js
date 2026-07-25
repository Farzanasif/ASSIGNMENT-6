//                  TASK #1
// let name = prompt('ENTER yOUR NAME') 
// let age = prompt('ENTER YOUR AGE')
// alert('welcome to this page')
// console.log(name)
// console.log(age);

//                  TASK #2
// let grade = prompt('ENTER YOUR MARKS')
// function checkgrade(marks) {
//     if(marks >= 80){
//         document.write('your grade is A')
//     }
//     else if(marks >= 70){
//         document.write('YOURN GRADE IS B')
//     }
//     else if(marks >= 60){
//         document.write('your grade is C')
//     }
//     else if(marks >= 50){
//         document.write('your grade is D')
//     }
//     else{
//         document.write('YOU ARE UNFORTUNATELY FAIL')
//     }
// }

// checkgrade(marks = grade)
//                  TASK #3
// for (let i = 2; i < 52; i = i + 2) {
//     document.write(i +"<br>")
// }
// for (let i = 1; i < 50; i++){
//     if(i % 2 === 1){
//         document.write(i + '<br>')
//     }


//                 TASK #4
// let i = 10
// while (i > 0) {
//     console.log(i--)
// }

//              TASK #5
// let arr = ['hasan','ali','farzan','adeel','john']
// arr.push('fatima')
// arr.shift()
// arr.unshift('usman')
// arr.pop()
// console.log(arr)

//              TASK #6
// let array = [10, 20, 30, 40, 50, 60];
// let arr = array.slice(1,4 )


// let deleted = array.splice(2,2)
// console.log (array)
// console.log(deleted)
//              TASK #7

// let name = prompt('ENTER YOUR NAME')
// let age = prompt('ENTER YOUR AGE ')
// let city = prompt('ENTER THE CITY YOU LIVE IN')
// let course = prompt('ENTER YOUR COURSE')
// console.log(name)
// console.log(city)

//              TASK #8 

// let arr = [
//     {
//         name : 'ZAIN'
//         ,marks : '82'
//     },{
//         name : 'ahmed'
//         ,marks : '90'
//     },{
//         name : 'sara'
//         ,marks : '68'
//     },{
//         name : 'shabana'
//         ,marks : '95'
//     }
// ]

//              PART (A)
// let loooop = arr.map(function(data,index){
//     return(data.name)
// })
// console.log(loooop)

//              PART (B)

// let each = arr.forEach(function(data,index) {
//     console.log(`${data.name} scored ${data.marks}`);
// });

//              BONUS CHALLENGE
let arr = [
    {
        name : 'ZAIN'
        ,marks : '82'
    },{
        name : 'ahmed'
        ,marks : '90'
    },{
        name : 'sara'
        ,marks : '68'
    },{
        name : 'shabana'
        ,marks : '95'
    }
]


// function find_topstudent(top){
//     let topmark = arr[0]    
    
    
//     for(let i = 1;i < top.length; i++){
//         if(top[i].marks > topmark.marks){
//             topmark = top[i]
//         }
    
    
    
//     }
// console.log('TOPPER OF THE EXAMINATION');
// console.log(`NAME:${topmark.name}`);
// console.log(`MARKS:${topmark.marks}`);




// }


// console.log(find_topstudent(arr))




























































