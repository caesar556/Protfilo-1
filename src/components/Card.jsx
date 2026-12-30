import { Tilt } from "react-tilt";

const CardElement = ({ title, description, icon }) => (
  <div className="about-card w-[250px] xs:w-[250px]">
    <Tilt className="w-[250px] xs:w-[250px] card-3d" options={{ max: 8, scale: 1, speed: 500 }}>
      <div className="shadow-card p-[1px] rounded-[20px] green-pink-gradient">
        <div className="card-3d-inner bg-secondary min-h-[280px] py-5 px-8 rounded-[20px] flex flex-col items-center justify-evenly gap-3">
          <img
            className="w-20 h-20 object-contain"
            src={icon}
            alt=""
            aria-hidden="true"
            width="80"
            height="80"
          />
          <div className="text-center">
            <h3 className="text-[20px] font-bold leading-tight">{title}</h3>
            {description && (
              <p className="text-[12px] text-third mt-2 leading-snug">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    </Tilt>
  </div>
);

export default CardElement;
