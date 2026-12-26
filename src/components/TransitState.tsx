import { type ReactNode } from "react";
import { Text, View } from "react-native";

import { RefreshClockIcon, SearchIcon } from "@/components/ArrivalsArt";
import { applyFont } from "@/components/applyFont";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { ShieldIcon, WifiIcon } from "@/components/icons";
import { type BartDepartureProblem } from "@/features/transit/useBartDepartures";
import { borderWidth, primitives, radius, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export function TransitLoadingSkeletons({ label, count }: { label: string; count: number }) {
  const { theme } = useTheme();
  const bar = { backgroundColor: theme.soft, borderRadius: 5 };

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityState={{ busy: true }}
      style={{ gap: spacing.space9 }}
    >
      {Array.from({ length: count }, (_, index) => (
        <Card
          key={index}
          borderWidth={borderWidth}
          style={{ gap: spacing.space8, padding: spacing.space12 }}
        >
          <View style={[bar, { width: 135, maxWidth: "100%", height: 13 }]} />
          <View style={[bar, { width: 79, maxWidth: "100%", height: 9 }]} />
          <View style={{ flexDirection: "row", gap: spacing.space6 }}>
            {[0, 1, 2].map((chip) => (
              <View
                key={chip}
                style={[bar, { width: 72, flexShrink: 1, height: 18, borderRadius: 6 }]}
              />
            ))}
          </View>
        </Card>
      ))}
    </View>
  );
}

export function TransitOfflineCard({
  subject,
  onRetry,
}: {
  subject: "arrivals" | "train positions";
  onRetry: () => void;
}) {
  const { theme, mode } = useTheme();

  return (
    <Card style={{ padding: spacing.space14, gap: spacing.space8 }}>
      <View style={{ flexDirection: "row", gap: spacing.space8, alignItems: "center" }}>
        <View
          style={{ width: 34, height: 34, alignItems: "center", justifyContent: "center" }}
          accessible={false}
        >
          <WifiIcon color={theme.accent} />
        </View>
        <Text accessibilityRole="header" style={applyFont(theme.font.directionTitle, theme.text)}>
          You’re offline
        </Text>
      </View>
      <Text
        accessibilityLiveRegion="polite"
        style={applyFont(theme.font.bodyMedium, mode === "dark" ? theme.textMuted : theme.text)}
      >
        {`Live ${subject} are unavailable. Check your connection and try again.`}
      </Text>
      <Button
        label="Try again"
        tone="ghost"
        labelColor={primitives.ink}
        fullWidth
        onPress={onRetry}
      />
    </Card>
  );
}

export function TransitUndergroundCard({
  stationName,
  detail,
}: {
  stationName: string;
  detail: string;
}) {
  const { theme } = useTheme();

  return (
    <Card style={{ backgroundColor: theme.warn, padding: spacing.space14, gap: spacing.space8 }}>
      <View style={{ flexDirection: "row", gap: spacing.space8, alignItems: "center" }}>
        <View
          style={{
            width: 34,
            height: 34,
            borderRadius: 12,
            backgroundColor: theme.card,
            alignItems: "center",
            justifyContent: "center",
          }}
          accessible={false}
        >
          <RefreshClockIcon />
        </View>
        <Text
          accessibilityRole="header"
          style={[applyFont(theme.font.directionTitle, theme.warnText), { flexShrink: 1 }]}
        >
          No signal underground
        </Text>
      </View>
      <Text
        accessibilityLiveRegion="polite"
        style={applyFont(theme.font.bodyMedium, theme.warnText)}
      >
        {`Showing last known position near ${stationName}. ${detail}`}
      </Text>
    </Card>
  );
}

type TransitActionCardProps = {
  title: string;
  detail: string;
  action?: { label: string; onPress: () => void };
};

function TransitActionCard({
  title,
  detail,
  action,
  icon,
  tinted = false,
}: TransitActionCardProps & { icon: ReactNode; tinted?: boolean }) {
  const { theme, mode } = useTheme();

  return (
    <Card
      style={{
        padding: spacing.space14,
        gap: spacing.space8,
        backgroundColor: tinted ? theme.tint : theme.card,
      }}
    >
      <View style={{ flexDirection: "row", gap: spacing.space8, alignItems: "center" }}>
        <View
          style={{
            width: 34,
            height: 34,
            borderRadius: radius.pill,
            backgroundColor: theme.card,
            alignItems: "center",
            justifyContent: "center",
          }}
          accessible={false}
        >
          {icon}
        </View>
        <Text
          accessibilityRole="header"
          style={[applyFont(theme.font.directionTitle, theme.text), { flexShrink: 1 }]}
        >
          {title}
        </Text>
      </View>
      <Text
        accessibilityLiveRegion="polite"
        style={[
          applyFont(theme.font.bodyMedium, mode === "dark" ? theme.textMuted : theme.text),
          { minHeight: 34 },
        ]}
      >
        {detail}
      </Text>
      {action && (
        <Button
          label={action.label}
          tone="ghost"
          outlineColor={primitives.ink}
          fullWidth
          onPress={action.onPress}
        />
      )}
    </Card>
  );
}

export function TransitEmptyCard(props: TransitActionCardProps) {
  const { mode } = useTheme();
  return <TransitActionCard {...props} icon={<SearchIcon mode={mode} />} />;
}

export function BartDepartureProblemCard({ state }: { state: BartDepartureProblem }) {
  const { theme } = useTheme();
  const cached = state.status === "cached";
  const observedTime = cached
    ? new Date(state.updatedAt).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "America/Los_Angeles",
        timeZoneName: "short",
      })
    : null;

  return (
    <TransitActionCard
      title={cached ? "Showing last reported estimates" : "BART estimates are unavailable"}
      detail={
        observedTime
          ? `BART reported these times at ${observedTime}. They may be out of date.`
          : "Railmates couldn’t get current departure estimates from BART. Please try again."
      }
      icon={cached ? <RefreshClockIcon /> : <WifiIcon color={theme.accent} />}
      action={{ label: "Try again", onPress: state.onRetry }}
    />
  );
}

export function TransitSharingOffCard({
  subject,
  onSettings,
  demo = false,
}: {
  subject: "arrivals" | "trains";
  onSettings: () => void;
  demo?: boolean;
}) {
  const { theme } = useTheme();
  const privacyCopy =
    subject === "arrivals"
      ? "Friends can’t see your ride status."
      : "Your ride status isn’t visible to friends.";
  return (
    <TransitActionCard
      title="Ride sharing is off"
      detail={`You can still see ${demo ? "mock" : "live"} ${subject}. ${privacyCopy}`}
      icon={<ShieldIcon color={theme.accent} />}
      tinted
      action={{ label: "Sharing settings", onPress: onSettings }}
    />
  );
}
