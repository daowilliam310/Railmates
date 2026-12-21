import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThreeStopsMotif } from "@/components/ArrivalsArt";
import { applyFont } from "@/components/applyFont";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { AwardIcon, ChevronIcon } from "@/components/icons";
import {
  borderWidth,
  borderWidthEmphasis,
  hardShadowOffset,
  primitives,
  spacing,
} from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export type ProfileStat = {
  value: string;
  label: string;
};

export type ProfileBadge = {
  title: string;
  detail: string;
};

type ProfileScreenProps = {
  name: string;
  initials: string;
  handle: string;
  stats: ProfileStat[];
  badges: ProfileBadge[];
  agencyDetail: string;
  onRideSharing: () => void;
  onAgencyPress: () => void;
  onSignOut: () => void;
};

export function ProfileScreen({
  name,
  initials,
  handle,
  stats,
  badges,
  agencyDetail,
  onRideSharing,
  onAgencyPress,
  onSignOut,
}: ProfileScreenProps) {
  const { theme, mode } = useTheme();
  const quiet = mode === "dark" ? theme.textMuted : theme.text;

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView contentContainerStyle={{ paddingBottom: hardShadowOffset }}>
        <View
          style={{
            paddingHorizontal: spacing.space16,
            paddingVertical: spacing.space8,
            gap: spacing.space5,
          }}
        >
          <View style={{ position: "relative", minHeight: 45, justifyContent: "center" }}>
            <Text style={applyFont(theme.font.screenTitle, theme.text)}>Profile</Text>
            <View
              pointerEvents="none"
              style={{ position: "absolute", left: 117, top: 14 }}
              testID="profile-motif"
            >
              <ThreeStopsMotif />
            </View>
          </View>
          <Text style={applyFont(theme.font.bodyMedium, quiet)}>
            Your rail stats, badges, and settings.
          </Text>
        </View>

        <View
          style={{
            paddingHorizontal: spacing.space16,
            paddingVertical: spacing.space8,
            gap: spacing.space10,
          }}
        >
          <Card
            borderWidth={borderWidthEmphasis}
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: spacing.space12,
              paddingHorizontal: spacing.space14,
              paddingVertical: spacing.space13,
              backgroundColor: theme.tint,
            }}
          >
            <View style={{ flex: 1, gap: spacing.space3 }}>
              <Text style={applyFont(theme.font.button, theme.text)}>{name}</Text>
              <Text style={applyFont(theme.font.meta, quiet)}>{handle}</Text>
            </View>
            <View
              style={{
                width: 46,
                height: 46,
                borderRadius: 23,
                borderWidth,
                borderColor: theme.border,
                backgroundColor: theme.accent,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={applyFont(theme.font.bodyBold, primitives.ink)}>{initials}</Text>
            </View>
          </Card>

          <View style={{ flexDirection: "row", gap: spacing.space8 }}>
            {stats.map((stat) => (
              <Card
                key={stat.label}
                borderWidth={borderWidth}
                style={{
                  flex: 1,
                  gap: spacing.space4,
                  padding: spacing.space10,
                }}
              >
                <Text style={applyFont(theme.font.statValue, theme.text)}>{stat.value}</Text>
                <Text style={applyFont(theme.font.captionBold, quiet)}>{stat.label}</Text>
              </Card>
            ))}
          </View>

          <Text style={applyFont(theme.font.subheading, theme.text)}>Your badges</Text>
          {badges.map((badge) => (
            <Card
              key={badge.title}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: spacing.space12,
                paddingHorizontal: spacing.space14,
                paddingVertical: spacing.space13,
              }}
            >
              <View style={{ flex: 1, gap: spacing.space3 }}>
                <Text style={applyFont(theme.font.button, theme.text)}>{badge.title}</Text>
                <Text style={applyFont(theme.font.meta, quiet)}>{badge.detail}</Text>
              </View>
              <AwardIcon color={theme.accent} />
            </Card>
          ))}

          <Text style={applyFont(theme.font.subheading, theme.text)}>Settings</Text>
          <Card
            borderWidth={borderWidth}
            style={{
              gap: spacing.space8,
              paddingHorizontal: spacing.space14,
              paddingVertical: spacing.space13,
            }}
          >
            <SettingRow
              title="Ride sharing"
              detail="Manage consent and friend permissions"
              onPress={onRideSharing}
            />
            <View style={{ height: 1, backgroundColor: theme.edge }} />
            <SettingRow title="Transit agency" detail={agencyDetail} onPress={onAgencyPress} />
          </Card>

          <Button label="Sign out" tone="secondary" fullWidth onPress={onSignOut} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingRow({
  title,
  detail,
  onPress,
}: {
  title: string;
  detail: string;
  onPress: () => void;
}) {
  const { theme, mode } = useTheme();
  const quiet = mode === "dark" ? theme.textMuted : theme.text;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: spacing.space12,
      }}
    >
      <View style={{ flex: 1, gap: spacing.space3 }}>
        <Text style={applyFont(theme.font.button, theme.text)}>{title}</Text>
        <Text style={applyFont(theme.font.meta, quiet)}>{detail}</Text>
      </View>
      <ChevronIcon color={theme.textMuted} />
    </Pressable>
  );
}
