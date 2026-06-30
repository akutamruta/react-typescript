import { useEffect, useState } from "react";
// import './App.css'
// @ts-expect-error - JS hook has no type declarations
import useWalmartPlusQuery from "../hooks/useWalmartPlusQuery";

function WalmartPlus() {
  const { data: responseData } = useWalmartPlusQuery();
  const [shouldShowWalmartPlus, setShouldShowWalmartPlus] = useState(false);
  const [wPlusTitle, setWPlusTitle] = useState("");
  const [wPlusSubtitle, setWPlusSubtitle] = useState("");

  useEffect(() => {
    if (responseData) {
      const data = responseData.data;
      const contentLayout = data?.contentLayout;
      const configs = contentLayout?.modules?.[0]?.configs;

      const shouldShow =
        data &&
        contentLayout &&
        contentLayout.modules &&
        contentLayout.modules.length > 0 &&
        configs?.showWPlusComponent === "True" &&
        !configs?.shouldHideFulfillmentOptInCheckbox &&
        data.product.isWplusMember;

      setShouldShowWalmartPlus(shouldShow);
      setWPlusTitle(configs?.wPlusTitle ?? "");
      setWPlusSubtitle(configs?.wPlusSubtitle ?? "");
    }
  }, [responseData]);

  return (
    <>
      {shouldShowWalmartPlus ? (
        <div className="card">
          <h3>How you'll get this item:</h3>
          <input type="checkbox" />
          <label>{`${wPlusTitle} Walmart+`}</label>
          <p>{wPlusSubtitle}</p>
        </div>
      ) : null}
    </>
  );
}

export default WalmartPlus;
