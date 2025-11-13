import { Calendar, LocaleConfig } from "react-native-calendars"
import React, { useState } from "react"
import { View } from "react-native"

export default function Calendario() {
  const [selected, setSelected] = useState("")

  return (
    <View className="bg-white rounded-2xl p-3">
      <Calendar
        current={new Date().toISOString().split("T")[0]}
        onDayPress={(day) => {
          console.log("Dia selecionado:", day.dateString)
          setSelected(day.dateString)
        }}
        markedDates={{
          [selected]: {
            selected: true,
            selectedColor: "#e21ca5",
            selectedTextColor: "#fff",
          },
          "2025-09-22": { selected: true, selectedColor: "#f8cdea" },
          "2025-09-27": { selected: true, selectedColor: "#f8cdea" },
        }}
        theme={{
          backgroundColor: "transparent",
          calendarBackground: "transparent",
          textSectionTitleColor: "#e21ca5",
          monthTextColor: "#e21ca5",
          arrowColor: "#e21ca5",
          todayTextColor: "#e21ca5",
          dayTextColor: "#e21ca5",
          textDayFontWeight: "500",
          textMonthFontWeight: "700",
          textDayHeaderFontWeight: "600",
          textDayFontSize: 16,
          textMonthFontSize: 18,
          textDayHeaderFontSize: 14,
        }}
      />
    </View>
  )
}

LocaleConfig.locales["pt-br"] = {
  monthNames: [
    "janeiro",
    "fevereiro",
    "março",
    "abril",
    "maio",
    "junho",
    "julho",
    "agosto",
    "setembro",
    "outubro",
    "novembro",
    "dezembro",
  ],
  monthNamesShort: [
    "jan",
    "fev",
    "mar",
    "abr",
    "mai",
    "jun",
    "jul",
    "ago",
    "set",
    "out",
    "nov",
    "dez",
  ],
  dayNames: [
    "domingo",
    "segunda",
    "terça",
    "quarta",
    "quinta",
    "sexta",
    "sábado",
  ],
  dayNamesShort: ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"],
  today: "hoje",
}

LocaleConfig.defaultLocale = "pt-br"
