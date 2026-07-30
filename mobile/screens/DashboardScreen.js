import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

export default function DashboardScreen({ route }) {
  const { schoolId, schoolName } = route.params || {};
  const actions = [
    { label: "Homework", icon: "H" },
    { label: "Fees Pay", icon: "F" },
    { label: "Feast Join", icon: "J" },
    { label: "Track", icon: "T" },
  ];

  const performance = [45, 70, 58, 80, 52, 60, 76];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <View>
            <Text style={styles.greeting}>Hi, P</Text>
            <Text style={styles.greetingSub}>Welcome</Text>
          </View>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileAvatarText}>P</Text>
          </View>
        </View>

        <View style={styles.quickActionsRow}>
          {actions.map((action) => (
            <TouchableOpacity key={action.label} style={styles.quickActionCard} activeOpacity={0.85}>
              <View style={styles.quickActionIconWrap}>
                <Text style={styles.quickActionIcon}>{action.icon}</Text>
              </View>
              <Text style={styles.quickActionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.studentSelector} activeOpacity={0.85}>
          <Text style={styles.studentSelectorText}>V</Text>
          <Text style={styles.studentSelectorArrow}>v</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, styles.blueCard]}>
            <Text style={styles.statTitle}>English Class Test</Text>
            <Text style={styles.statMeta}>Today</Text>
            <Text style={styles.statValue}>Scheduled</Text>
          </View>

          <View style={[styles.statCard, styles.yellowCard]}>
            <Text style={styles.statTitle}>Fee payment</Text>
            <Text style={styles.statMeta}>This month</Text>
            <Text style={styles.statValue}>Pending</Text>
          </View>

          <View style={[styles.statCard, styles.orangeCard]}>
            <Text style={styles.statTitle}>Attendance</Text>
            <Text style={styles.statMeta}>Last 30 days</Text>
            <Text style={styles.statValue}>Present</Text>
          </View>

          <View style={[styles.statCard, styles.purpleCard]}>
            <Text style={styles.statTitle}>Upcoming fee</Text>
            <Text style={styles.statMeta}>2 months</Text>
            <Text style={styles.statValue}>24,500</Text>
          </View>
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Weekly Performance</Text>
          <View style={styles.chartRow}>
            {performance.map((bar, index) => (
              <View key={`bar-${index}`} style={styles.chartCol}>
                <View style={[styles.chartBar, { height: `${bar}%` }]} />
                <Text style={styles.chartLabel}>{index + 1}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Free Courses</Text>
          <View style={styles.freeCourseBanner}>
            <View style={styles.freeCourseTextWrap}>
              <Text style={styles.freeCourseEyebrow}>LET'S</Text>
              <Text style={styles.freeCourseMain}>MATH TOGETHER</Text>
              <Text style={styles.freeCourseSub}>Saturday 5 PM</Text>
            </View>
            <View style={styles.freeCourseArtwork}>
              <Text style={styles.artworkText}>LIVE</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Let's Talks Together</Text>
          <View style={styles.videoCard}>
            <View style={styles.playCircle}>
              <Text style={styles.playText}>{">"}</Text>
            </View>
            <View style={styles.videoTextWrap}>
              <Text style={styles.videoTitle}>Let's Maths Together</Text>
              <Text style={styles.videoSub}>with P</Text>
            </View>
            <TouchableOpacity style={styles.videoAction} activeOpacity={0.85}>
              <Text style={styles.videoActionText}>Go</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.schoolInfo}>School: {schoolName || "-"} (ID: {schoolId || "-"})</Text>
      </ScrollView>

      <View style={styles.bottomTabs}>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabIcon}>H</Text>
          <Text style={styles.tabLabelActive}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabIcon}>C</Text>
          <Text style={styles.tabLabel}>Cal</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabIcon}>B</Text>
          <Text style={styles.tabLabel}>Bus</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabIcon}>M</Text>
          <Text style={styles.tabLabel}>Menu</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f7f8fc",
  },

  header: {
    backgroundColor: "#ff4646",
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 12,
  },

  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  greeting: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },

  greetingSub: {
    color: "#ffdede",
    fontSize: 11,
    marginTop: 2,
  },

  profileAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
  },

  profileAvatarText: {
    color: "#ff4646",
    fontWeight: "700",
  },

  quickActionsRow: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  quickActionCard: {
    width: "23%",
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
  },

  quickActionIconWrap: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#ece8ff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 4,
  },

  quickActionIcon: {
    color: "#5f28d6",
    fontSize: 10,
    fontWeight: "700",
  },

  quickActionLabel: {
    fontSize: 9,
    color: "#2f3351",
    fontWeight: "600",
  },

  studentSelector: {
    marginTop: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    height: 28,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  studentSelectorText: {
    color: "#1f2340",
    fontSize: 12,
    fontWeight: "600",
  },

  studentSelectorArrow: {
    color: "#6c7192",
    fontSize: 12,
  },

  content: {
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 14,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  statCard: {
    width: "48.5%",
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },

  blueCard: {
    backgroundColor: "#3f4a84",
  },

  yellowCard: {
    backgroundColor: "#ffcd3a",
  },

  orangeCard: {
    backgroundColor: "#f6c03f",
  },

  purpleCard: {
    backgroundColor: "#5a2dc7",
  },

  statTitle: {
    color: "#ffffff",
    fontSize: 10,
    fontWeight: "700",
  },

  statMeta: {
    color: "#f2f3ff",
    fontSize: 9,
    marginTop: 4,
  },

  statValue: {
    color: "#ffffff",
    fontSize: 10,
    marginTop: 8,
    fontWeight: "700",
  },

  sectionBlock: {
    marginTop: 8,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1f2340",
    marginBottom: 8,
  },

  chartRow: {
    height: 90,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  chartCol: {
    width: "12%",
    alignItems: "center",
  },

  chartBar: {
    width: 12,
    borderRadius: 6,
    backgroundColor: "#f5c84d",
  },

  chartLabel: {
    marginTop: 4,
    fontSize: 9,
    color: "#6e7290",
  },

  freeCourseBanner: {
    backgroundColor: "#ffdc59",
    borderRadius: 10,
    minHeight: 72,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  freeCourseTextWrap: {
    flex: 1,
  },

  freeCourseEyebrow: {
    fontSize: 9,
    color: "#432675",
    fontWeight: "700",
  },

  freeCourseMain: {
    fontSize: 16,
    color: "#4a1f8f",
    fontWeight: "800",
    marginTop: 1,
  },

  freeCourseSub: {
    fontSize: 10,
    color: "#4a1f8f",
    marginTop: 4,
  },

  freeCourseArtwork: {
    width: 58,
    height: 48,
    borderRadius: 8,
    backgroundColor: "#5425c6",
    justifyContent: "center",
    alignItems: "center",
  },

  artworkText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 10,
  },

  videoCard: {
    borderWidth: 1,
    borderColor: "#ececf5",
    borderRadius: 8,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
  },

  playCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#efeff8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  playText: {
    color: "#5f28d6",
    fontSize: 11,
    fontWeight: "700",
    marginLeft: 2,
  },

  videoTextWrap: {
    flex: 1,
  },

  videoTitle: {
    color: "#1f2340",
    fontWeight: "600",
    fontSize: 12,
  },

  videoSub: {
    color: "#7a7f9f",
    fontSize: 10,
    marginTop: 2,
  },

  videoAction: {
    backgroundColor: "#5f28d6",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },

  videoActionText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },

  schoolInfo: {
    marginTop: 10,
    fontSize: 10,
    color: "#7a7f9f",
    textAlign: "center",
  },

  bottomTabs: {
    height: 56,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ececf5",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 2,
  },

  tabItem: {
    alignItems: "center",
  },

  tabIcon: {
    color: "#6f7493",
    fontSize: 11,
    fontWeight: "700",
  },

  tabLabel: {
    color: "#6f7493",
    fontSize: 9,
    marginTop: 2,
  },

  tabLabelActive: {
    color: "#5f28d6",
    fontSize: 9,
    marginTop: 2,
    fontWeight: "700",
  },
});