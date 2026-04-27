import logo from "@/assets/images/logo.svg";

interface TitleProps {
  children: React.ReactNode;
  className?: string;
}

const Title = ({ children }: TitleProps) => {
  return (
    <div className="flex items-center justify-center gap-3 border-b border-gray-600 pb-3 mb-5">
      <div className="w-8">
        <img src={logo} alt="Pan Am" className="w-full" />
      </div>
      <h1 className="text-4xl font-bold pb-1">{children}</h1>
    </div>
  );
};

export default Title;
