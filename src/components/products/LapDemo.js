import Card from "./Card";
import { data } from "./data";

const LapDemo = () => {
  const dataShow = data.map((el, index) => (
    <Card
      key={index}
      img={el.img}
      title={el.title}
      desc={el.desc}
      core={el.core}
      gen={el.gen}
      ram={el.ram}
      hard={el.hard}
    />
  ));
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "30px",
        flexWrap: "wrap",
        marginBottom: "50px",
      }}
    >
      {dataShow}
    </div>
  );
};

export default LapDemo;
//       ⚡ خدمة الصيانة الفورية (Express Repair):
// - ⏱️ إتمام الإصلاح خلال ساعات قليلة فقط
// - 🧑‍🔧 أولوية في التعامل مع الجهاز فور تسليمه
// - 💬 تقرير فني مختصر عن الإصلاح الذي تم تنفيذه
//  🔸 بالإضافة إلى:
// - ✅ استعادة البيانات (Data Recovery)
// - ✅ إصلاح الشاشات – شاشات الكسر والضغط
