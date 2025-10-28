import { Container } from "react-bootstrap";
import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";
import styles from "./styles.module.css";

const {errCon, errNum, errT, errP}= styles;

const Error = () => {
  const error = useRouteError();


  if(isRouteErrorResponse(error)){
    errorStatus = error.status;
    errorStatusText = error.statusText;
  }else{
    errorStatus = 404;
    errorStatusText = "Page not found";
  }

  return (
    <Container className={errCon}>
        <h3 className={errNum}>{errorStatus}</h3>
        {/* <h3 className={errNum}>{error.status}</h3> */}
        <p className={errT}>{errorStatusText}</p>
        {/* <p className={errT}>{error.statusText}</p> */}
        <Link to="/" replace={true} className={errP}>
            Looks like you got lost, go back to home
        </Link>
    </Container>
  )
}

export default Error
