import { useRouteError } from "react-router-dom";

function Error(){
    const err = useRouteError();
    console.log(err);
    return(
        <>
        <h1>{err.status}</h1>
        <h1>{err.statusText}</h1>
        <h1>{err.data}</h1>
        <p>Something went wrong</p>
        <img src="https://www.google.com/imgres?q=error&imgurl=https%3A%2F%2Fuxwing.com%2Fwp-content%2Fthemes%2Fuxwing%2Fdownload%2Fsigns-and-symbols%2Ferror-icon.svg&imgrefurl=https%3A%2F%2Fuxwing.com%2Ferror-icon%2F&docid=k34K9OJPTQU3wM&tbnid=Ea9Tr9b6nvALCM&vet=12ahUKEwiVor66yf2PAxURRmwGHTaJHMgQM3oECB8QAA..i&w=800&h=674&hcb=2&ved=2ahUKEwiVor66yf2PAxURRmwGHTaJHMgQM3oECB8QAA"></img>

        </>
    )
}
export default Error;