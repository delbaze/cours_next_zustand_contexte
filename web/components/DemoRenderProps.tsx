import { ReactNode, useState } from "react";

function Compteur({
  children,
}: {
  children: (n: number, incrementer: () => void) => ReactNode;
}) {
  const [n, setN] = useState(0);

  return <>{children(n, () => setN(n + 1))}</>;
}

function DemoRenderProps() {
  const appel = (n: number) => {
    console.log(n);
  };
  return (
    <div>
      <Compteur>
        {(n, incrementer) => (
          <button
            onClick={() => {
              incrementer();
              appel(n);
            }}
          >
            {" "}
            Cliqué {n} fois
          </button>
        )}
      </Compteur>
    </div>
  );
}

export default DemoRenderProps;
