// function Welcome(props){
//     return <>
//     <h1>{props.name}</h1>
//     <h1>{props.course}</h1>
//     <h1>{props.duration}</h1>
//     </>
// }
// export default Welcome;

function Welcome({name,course,duration}){
    return <>
    <h1>{name}</h1>
    <h1>{course}</h1>
    <h1>{duration}</h1>
    </>
}
export default Welcome;