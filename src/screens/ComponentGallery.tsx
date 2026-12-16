import { useState, type ReactNode } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { applyFont } from "@/components/applyFont";
import { ArrivalRow } from "@/components/ArrivalRow";
import { Banner, type BannerState } from "@/components/Banner";
import { BottomSheet } from "@/components/BottomSheet";
import { Button, type ButtonState, type ButtonTone } from "@/components/Button";
import { CountBadge } from "@/components/CountBadge";
import { FriendPin } from "@/components/FriendPin";
import { FriendRow } from "@/components/FriendRow";
import { Input } from "@/components/Input";
import { LeaderboardRow } from "@/components/LeaderboardRow";
import { LineChip } from "@/components/LineChip";
import { ScreenHeader } from "@/components/ScreenHeader";
import { StationCard } from "@/components/StationCard";
import { StationDot } from "@/components/StationDot";
import { TabBar, type TabId } from "@/components/TabBar";
import { Toggle } from "@/components/Toggle";
import { spacing, type LineName } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

const lines: LineName[] = ["red", "orange", "yellow", "green", "blue"];
const buttonTones: ButtonTone[] = ["primary", "secondary", "ghost"];
const buttonStates: ButtonState[] = ["default", "pressed", "disabled"];
const bannerStates: BannerState[] = ["info", "warning", "offline", "underground"];

const bannerCopy: Record<BannerState, string> = {
  info: "Check the latest BART status.",
  warning: "Check the latest BART status.",
  offline: "Check the latest BART status.",
  underground: "Showing the last known BART status.",
};

export function ComponentGallery() {
  const { theme, mode, setPreference } = useTheme();
  const [rideSharing, setRideSharing] = useState(true);
  const [activeTab, setActiveTab] = useState<TabId>("arrivals");
  const [email, setEmail] = useState("");

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView contentContainerStyle={{ padding: spacing.space16, gap: spacing.space24 }}>
        <View style={{ gap: spacing.space8 }}>
          <Text style={applyFont(theme.font.heading, theme.text)}>Component gallery</Text>
          <Text style={applyFont(theme.font.body, theme.textMuted)}>{mode}</Text>
          <View style={{ flexDirection: "row", gap: spacing.space8 }}>
            <View style={{ flex: 1 }}>
              <Button
                label="Light"
                tone={mode === "light" ? "primary" : "secondary"}
                onPress={() => setPreference("light")}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Button
                label="Dark"
                tone={mode === "dark" ? "primary" : "secondary"}
                onPress={() => setPreference("dark")}
              />
            </View>
          </View>
        </View>

        <Section title="Button">
          {buttonTones.map((tone) =>
            buttonStates.map((state) => (
              <Button key={`${tone}-${state}`} label="Continue" tone={tone} state={state} />
            )),
          )}
        </Section>

        <Section title="Line chip">
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.space8 }}>
            {lines.map((line) => (
              <LineChip key={line} line={line} label="Destination · 4 min" />
            ))}
          </View>
        </Section>

        <Section title="Toggle">
          <Toggle
            value={rideSharing}
            onValueChange={setRideSharing}
            accessibilityLabel="Share ride status"
          />
        </Section>

        <Section title="Tab bar">
          <TabBar active={activeTab} onChange={setActiveTab} />
        </Section>

        <Section title="Banner">
          {bannerStates.map((state) => (
            <Banner key={state} state={state} title="Service update" message={bannerCopy[state]} />
          ))}
        </Section>

        <Section title="Card">
          <StationCard
            name="MacArthur"
            distance="0.3 mi away"
            arrivals={[
              { line: "red", label: "Richmond · 4 min" },
              { line: "orange", label: "Berryessa · 7 min" },
              { line: "yellow", label: "Antioch · 9 min" },
            ]}
          />
          <FriendRow initials="JL" name="Jamie Lee" status="Red Line · next stop MacArthur" />
          <LeaderboardRow rank="01" initials="JL" name="Jamie Lee" value="31 stops" />
          <BottomSheet
            title="Red Line to Richmond"
            riderStatus="Jamie Lee is riding this train"
            stops={[
              { name: "MacArthur", eta: "2 min" },
              { name: "Ashby", eta: "6 min" },
              { name: "Downtown Berkeley", eta: "9 min" },
            ]}
          />
        </Section>

        <Section title="Arrival row">
          <ArrivalRow line="red" destination="Richmond" eta="4 min" />
        </Section>

        <Section title="Input">
          <Input
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            accessibilityLabel="Email"
          />
        </Section>

        <Section title="Screen header">
          <ScreenHeader title="Station details" />
        </Section>

        <Section title="Map markers">
          <View style={{ flexDirection: "row", alignItems: "flex-end", gap: spacing.space16 }}>
            <StationDot />
            <FriendPin />
            <CountBadge count="2" />
          </View>
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  const { theme } = useTheme();
  return (
    <View style={{ gap: spacing.space8 }}>
      <Text style={applyFont(theme.font.label, theme.textMuted)}>{title}</Text>
      {children}
    </View>
  );
}
