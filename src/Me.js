/** @format */

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialIcons as Icon } from "@expo/vector-icons";

const NAVY = "#0B2A5B",
  GOLD = "#F2A900",
  KEY = "user";
const INSTITUTES = [
  "معهد نفط بيجي",
  "معهد نفط كركوك",
  "معهد نفط البصرة",
  "معهد نفط ميسان",
  "معهد نفط بغداد",
];
const COMPANIES = [
  "شركة نفط البصرة",
  "شركة نفط الشمال",
  "شركة نفط ميسان",
  "شركة نفط الوسط",
  "شركة الحفر العراقية",
];
const EMPTY = {
  name: "",
  role: null,
  institute: null,
  employed: false,
  company: "",
};

function Row({ icon, label, value, onEdit }) {
  return (
    <TouchableOpacity style={s.row} onPress={onEdit} activeOpacity={0.8}>
      <View style={s.rowIcon}>
        <Icon name={icon} size={22} color={NAVY} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.rowL}>{label}</Text>
        <Text style={s.rowV}>{value || "—"}</Text>
      </View>
      <View style={s.pencil}>
        <Icon name='edit' size={18} color={GOLD} />
      </View>
    </TouchableOpacity>
  );
}

function Option({ label, selected, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[s.opt, selected && s.optOn]}>
      <Text style={s.optT}>{label}</Text>
      <Icon
        name={selected ? "check-circle" : "radio-button-unchecked"}
        size={24}
        color={selected ? NAVY : "#C5CCDA"}
      />
    </TouchableOpacity>
  );
}

export default function Me({ onReset }) {
  const [user, setUser] = useState(EMPTY);
  const [editing, setEditing] = useState(null); // name | role | institute | job
  const [draft, setDraft] = useState(EMPTY);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((v) => v && setUser({ ...EMPTY, ...JSON.parse(v) }))
      .catch(() => {});
  }, []);

  const open = (field) => {
    setDraft(user);
    setEditing(field);
  };
  const set = (k, v) => setDraft((p) => ({ ...p, [k]: v }));

  const valid =
    editing === "name" ? draft.name.trim().length > 1
    : editing === "job" ? !draft.employed || draft.company.trim().length > 1
    : editing === "role" ? !!draft.role
    : !!draft.institute;

  const save = async () => {
    const next = {
      ...draft,
      name: draft.name.trim(),
      company: draft.employed ? draft.company.trim() : "",
    };
    setUser(next);
    setEditing(null);
    try {
      await AsyncStorage.setItem(KEY, JSON.stringify(next));
    } catch (e) {}
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const isStudent = user.role === "student";
  const roleText =
    user.role ?
      isStudent ? "طالب في معهد نفط"
      : "خريج معهد نفط"
    : "";
  const jobText = user.employed ? `موظف في ${user.company}` : "غير موظف";

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={s.hero}>
          <View style={s.avatar}>
            <Text style={s.avatarT}>{(user.name || "؟").trim().charAt(0)}</Text>
          </View>
          <Text style={s.name}>{user.name || "مستخدم"}</Text>
          {!!user.role && (
            <View style={s.badge}>
              <Icon
                name={isStudent ? "school" : "workspace-premium"}
                size={16}
                color={NAVY}
              />
              <Text style={s.badgeT}>{isStudent ? "طالب" : "خريج"}</Text>
            </View>
          )}
        </View>

        <View style={s.body}>
          <Text style={s.sec}>بياناتي</Text>
          <Row
            icon='person'
            label='الاسم'
            value={user.name}
            onEdit={() => open("name")}
          />
          <Row
            icon='badge'
            label='الصفة'
            value={roleText}
            onEdit={() => open("role")}
          />
          <Row
            icon='account-balance'
            label={isStudent ? "المعهد الذي أدرس فيه" : "المعهد الذي تخرجت منه"}
            value={user.institute}
            onEdit={() => open("institute")}
          />
          <Row
            icon='work'
            label='الوظيفة'
            value={jobText}
            onEdit={() => open("job")}
          />

          {!!onReset && (
            <TouchableOpacity
              style={s.reset}
              onPress={onReset}
              activeOpacity={0.85}>
              <Icon name='logout' size={20} color='#D64545' />
              <Text style={s.resetT}>إعادة ضبط البيانات</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      {saved && (
        <View style={s.toast}>
          <Icon name='check-circle' size={20} color='#fff' />
          <Text style={s.toastT}>تم حفظ التعديل</Text>
        </View>
      )}

      <Modal
        visible={!!editing}
        transparent
        animationType='slide'
        onRequestClose={() => setEditing(null)}>
        <KeyboardAvoidingView
          style={s.overlay}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={0}>
          <Pressable style={{ flex: 1 }} onPress={() => setEditing(null)} />
          <View style={s.sheet}>
            <View style={s.grip} />
            <ScrollView
              keyboardShouldPersistTaps='handled'
              showsVerticalScrollIndicator={false}>
              {editing === "name" && (
                <View>
                  <Text style={s.sheetT}>تعديل الاسم</Text>
                  <View style={s.inputBox}>
                    <Icon name='person' size={22} color='#98A2B3' />
                    <TextInput
                      style={s.input}
                      value={draft.name}
                      onChangeText={(v) => set("name", v)}
                      placeholder='اكتب اسمك'
                      placeholderTextColor='#98A2B3'
                      autoFocus
                    />
                  </View>
                </View>
              )}
              {editing === "role" && (
                <View>
                  <Text style={s.sheetT}>تعديل الصفة</Text>
                  <Option
                    label='طالب في معهد نفط'
                    selected={draft.role === "student"}
                    onPress={() => set("role", "student")}
                  />
                  <Option
                    label='خريج معهد نفط'
                    selected={draft.role === "graduate"}
                    onPress={() => set("role", "graduate")}
                  />
                </View>
              )}
              {editing === "institute" && (
                <View>
                  <Text style={s.sheetT}>اختر المعهد</Text>
                  {INSTITUTES.map((n) => (
                    <Option
                      key={n}
                      label={n}
                      selected={draft.institute === n}
                      onPress={() => set("institute", n)}
                    />
                  ))}
                </View>
              )}
              {editing === "job" && (
                <View>
                  <Text style={s.sheetT}>تعديل الوظيفة</Text>
                  <Option
                    label='نعم، أنا موظف'
                    selected={draft.employed === true}
                    onPress={() => set("employed", true)}
                  />
                  <Option
                    label='لا، لست موظفاً'
                    selected={draft.employed === false}
                    onPress={() => set("employed", false)}
                  />
                  {draft.employed && (
                    <View>
                      <View style={[s.inputBox, { marginTop: 6 }]}>
                        <Icon name='business' size={22} color='#98A2B3' />
                        <TextInput
                          style={s.input}
                          value={draft.company}
                          onChangeText={(v) => set("company", v)}
                          placeholder='اسم الشركة النفطية'
                          placeholderTextColor='#98A2B3'
                        />
                      </View>
                      <View style={s.chips}>
                        {COMPANIES.map((c) => (
                          <TouchableOpacity
                            key={c}
                            onPress={() => set("company", c)}
                            style={[
                              s.chip,
                              draft.company === c && { backgroundColor: NAVY },
                            ]}>
                            <Text
                              style={[
                                s.chipT,
                                draft.company === c && { color: "#fff" },
                              ]}>
                              {c}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </View>
                  )}
                </View>
              )}
            </ScrollView>

            <View style={s.btns}>
              <TouchableOpacity
                style={[s.save, !valid && { opacity: 0.4 }]}
                disabled={!valid}
                onPress={save}
                activeOpacity={0.85}>
                <Text style={s.saveT}>حفظ</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={s.cancel}
                onPress={() => setEditing(null)}>
                <Text style={s.cancelT}>إلغاء</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  hero: {
    backgroundColor: NAVY,
    alignItems: "center",
    paddingTop: 22,
    paddingBottom: 34,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.25)",
  },
  avatarT: { fontSize: 40, fontWeight: "800", color: NAVY },
  name: { color: "#fff", fontSize: 22, fontWeight: "800", marginTop: 12 },
  badge: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: GOLD,
    borderRadius: 14,
    paddingVertical: 4,
    paddingHorizontal: 12,
    marginTop: 8,
  },
  badgeT: { color: NAVY, fontWeight: "800", marginRight: 4 },

  body: { padding: 16 },
  sec: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1B1B1B",
    textAlign: "right",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  rowIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#DDE6FB",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  rowL: { color: "#667085", fontSize: 12, textAlign: "right" },
  rowV: {
    color: NAVY,
    fontSize: 16,
    fontWeight: "800",
    textAlign: "right",
    marginTop: 2,
  },
  pencil: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#FFF4DA",
    alignItems: "center",
    justifyContent: "center",
  },
  reset: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#F3B9B9",
    backgroundColor: "#FDECEC",
    borderRadius: 14,
    paddingVertical: 12,
    marginTop: 14,
  },
  resetT: { color: "#D64545", fontWeight: "800", marginRight: 8 },

  toast: {
    position: "absolute",
    bottom: 20,
    alignSelf: "center",
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#1E9E5A",
    borderRadius: 22,
    paddingVertical: 10,
    paddingHorizontal: 18,
    elevation: 6,
  },
  toastT: { color: "#fff", fontWeight: "800", marginRight: 6 },

  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.45)" },
  sheet: {
    maxHeight: "85%",
    backgroundColor: "#F8F9FC",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 18,
  },
  grip: {
    alignSelf: "center",
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#D0D5DD",
    marginBottom: 12,
  },
  sheetT: {
    fontSize: 19,
    fontWeight: "800",
    color: NAVY,
    textAlign: "right",
    marginBottom: 14,
  },
  inputBox: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 12,
    borderWidth: 2,
    borderColor: "#E3E8F2",
    marginBottom: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 13,
    paddingHorizontal: 8,
    textAlign: "right",
    fontSize: 16,
  },
  opt: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "#E3E8F2",
  },
  optOn: { borderColor: NAVY, backgroundColor: "#EEF2FC" },
  optT: { fontSize: 15, fontWeight: "800", color: NAVY },
  chips: { flexDirection: "row-reverse", flexWrap: "wrap" },
  chip: {
    backgroundColor: "#E7ECF8",
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 14,
    marginLeft: 8,
    marginBottom: 8,
  },
  chipT: { color: NAVY, fontWeight: "700", fontSize: 13 },
  btns: { flexDirection: "row-reverse", marginTop: 12 },
  save: {
    flex: 1,
    backgroundColor: GOLD,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveT: { color: NAVY, fontWeight: "800", fontSize: 16 },
  cancel: {
    paddingHorizontal: 22,
    justifyContent: "center",
    marginRight: 10,
    backgroundColor: "#E7ECF8",
    borderRadius: 14,
  },
  cancelT: { color: NAVY, fontWeight: "800" },
});
