// function A() {
//     const sytle= {
//         backgroundColor:"blue",
//         padding:"20px",
//         margin:"10px",
//         borderRadius:"20px"
    
//     };
//     const syle1={
//         margin:"20px",
//         textAlign:"center"
//     };
//     return (    
//         <div style={style}>

//             <p style={style1}>name:mahesh</p> 
//             <p style={style1}>age:20</p> 
    
//         </div>
//     );
// }   
// export default A;


function A() {

    const style = {

        backgroundColor: "blue",
        padding: "20px",
        margin: "10px",
        borderRadius: "20px"
    };


    const style1 = {

        margin: "20px",
        textAlign: "center"
    };
    

    return (
        <div style={style}>
            <p style={style1}>name: mahesh</p>
            <p style={style1}>age: 20</p>
        </div>
    );
}

export default A;
