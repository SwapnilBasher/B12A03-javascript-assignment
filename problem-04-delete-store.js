/** Problem 04 - (Delete / Store) */
var fileName= "data.docx";
//write your code here
if(fileName[0] === '#'){
    console.log('Store');
}
else if( (fileName.split('.').pop() === 'pdf' || fileName.split('.').pop() === 'docx') ){
    console.log('Store');
}
else{
    console.log('Delete');
}
