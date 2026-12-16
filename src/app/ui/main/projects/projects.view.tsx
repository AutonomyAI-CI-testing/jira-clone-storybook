import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/* The page is a permanently black surface, so it resolves its tokens in
          the dark scope: `text-font-success` then gives the green the design
          system pairs with a dark background. */}
      <div className="dark flex h-full w-full items-center justify-center bg-black">
        <h1 className="font-primary-black text-7xl text-font-success">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
