// rfceと入力後タブキーを押す
import React from 'react'

// propsを分割代入で受け取る場合(はやりの書き方)
const Test = ({gs, age, zz, bb}) => {
    return (
        /* <React.Fragment>の略 */
        <>
            <div>{gs}</div>
            <p>{age}</p>
            <p>{zz}</p>
            <p>{bb}</p>
        </>
        /* </React.Fragment> の略*/
    );
}

// propsでちゃんと書く場合
// const Test = (props) => {
//     return (
//         /* <React.Fragment>の略 */
//         <>
//             <div>{props.gs}</div>
//             <p>{props.age}</p>
//             <p>{props.zz}</p>
//             <p>{props.bb}</p>
//         </>
//         /* </React.Fragment> の略*/
//     );
// }


export default Test

