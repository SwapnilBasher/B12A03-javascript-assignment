/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here
for( var year = 1 ; year <= experience ; year++){
    var thisYearIncrement = 0.05*startingSalary;
    startingSalary += thisYearIncrement;
}
console.log(startingSalary.toFixed(2));