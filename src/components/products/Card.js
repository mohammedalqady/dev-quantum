const Card = (props) => {
  return (
    <div style={{ widt: "300px", marginTop: "30px" }}>
      <div
        style={{
          backgroundImage: `url(${props.img})`,
          width: "300px",
          height: "300px",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "20px",
        }}
      ></div>

      <h5 style={{ marginLeft: "50px" }}>{props.title}</h5>
      <h3 style={{ color: "gray", fontWeight: "normal" }}>{props.desc}</h3>
      
      {/* ////////////////////////// */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        //   marginBottom: "-20px",
        }}
      >
        <h4 style={{ fontWeight: "normal" }}>{props.core}</h4>
        <h4 style={{ marginRight: "40px", fontWeight: "normal" }}>
          {props.gen}
        </h4>
      </div>

      {/* ///////////////////// */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "-20px",
        }}
      >
        <h5 style={{fontWeight: "normal" }}>{props.ram}</h5>
        <h5 style={{ marginRight: "40px", fontWeight: "normal" }}>{props.hard}</h5>
      </div>
    </div>
  );
};

export default Card;
