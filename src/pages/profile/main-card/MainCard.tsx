import { Card } from "@heroui/card";
import CardField from "@/pages/profile/main-card/card-field/CardField.tsx";
import { mainFields, fields } from "@/pages/profile/main-card/model/fields.ts";

const MainCard = () => {
  return (
    <>
      <Card isBlurred className={"p-2 flex flex-col gap-2 mt-10"}>
        {mainFields.map((item, index) => {
          return (
            <CardField
              key={index}
              Icon={item.Icon}
              isLast={item.isLast}
              name={item.name}
              text={item.text}
            />
          );
        })}
      </Card>

      <Card isBlurred className={"p-2 flex flex-col gap-2 mt-5"}>
        {fields.map((item, index) => (
          <CardField
            key={index}
            Icon={item.Icon}
            isLast={item.isLast}
            text={item.text}
          />
        ))}
      </Card>
    </>
  );
};

export default MainCard;
