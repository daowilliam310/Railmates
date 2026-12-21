import { useRouter } from "expo-router";

import { agencies, bartAgency } from "@/data/mock/agencies";
import { TransitAgenciesScreen } from "@/screens/TransitAgenciesScreen";

const futureAgencies = agencies.filter((agency) => !agency.enabled);

export default function TransitAgenciesRoute() {
  const router = useRouter();

  return (
    <TransitAgenciesScreen
      currentAgency={bartAgency}
      futureAgencies={futureAgencies}
      onBack={() => {
        if (router.canGoBack()) {
          router.back();
        } else {
          router.replace("/profile");
        }
      }}
    />
  );
}
