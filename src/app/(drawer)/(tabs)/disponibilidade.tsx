import { View, Text, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { colors } from "@/src/styles/colors";
import { RoupaService } from "@/src/services/api";
import { useState, useEffect } from "react";
import { Calendar, LocaleConfig } from 'react-native-calendars';

LocaleConfig.locales['br'] = {
  monthNames: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
  monthNamesShort: ['Jan.', 'Fev.', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul.', 'Ago', 'Set.', 'Out.', 'Nov.', 'Dez.'],
  dayNames: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'],
  dayNamesShort: ['Dom.', 'Seg.', 'Ter.', 'Qua.', 'Qui.', 'Sex.', 'Sáb.'],
  today: "Hoje"
};
LocaleConfig.defaultLocale = 'br';

export default function Disponibilidade() {
    const params = useLocalSearchParams();
    
    const [occupiedDates, setOccupiedDates] = useState<any>({}); 
    const [markedDates, setMarkedDates] = useState<any>({});
    const [startDate, setStartDate] = useState<string | null>(null);
    const [endDate, setEndDate] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const LIGHT_PINK = '#FFD1F5';
    const MAGENTA = colors.magenta;

    useEffect(() => {
        carregarDatasOcupadas(params.roupaId as string);
    }, [params.roupaId]);

    const addDays = (dateString: string, days: number) => {
        const [year, month, day] = dateString.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        date.setDate(date.getDate() + days);
        
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    async function carregarDatasOcupadas(roupaId: string) {
        try {
            const reservas = await RoupaService.getReservasDaRoupa(roupaId);
            let ocupadas: any = {};

            reservas.forEach((reserva: any) => {
                let current = reserva.data_inicio;
                const end = reserva.data_fim;
                
                while (current <= end) {
                    ocupadas[current] = {
                        disabled: true, 
                        disableTouchEvent: true,
                        customStyles: {
                            container: {
                                backgroundColor: '#F3F4F6',
                                borderRadius: 4,
                                borderWidth: 1,
                                borderColor: '#E5E7EB'
                            },
                            text: {
                                color: '#9CA3AF', 
                                textDecorationLine: 'line-through'
                            }
                        }
                    };
                    current = addDays(current, 1);
                }
            });
            
            setOccupiedDates(ocupadas);
            setMarkedDates(ocupadas);
        } catch (e) {
            console.log("Erro ao carregar datas", e);
        } finally {
            setLoading(false);
        }
    }

    const onDayPress = (day: any) => {
        const dateString = day.dateString;
        
        if (occupiedDates[dateString]) return;

        let novoStart = startDate;
        let novoEnd = endDate;

        if (!startDate || (startDate && endDate)) {
            novoStart = dateString;
            novoEnd = null;
        } else if (startDate && !endDate) {
            if (dateString < startDate) {
                novoStart = dateString;
                novoEnd = startDate;
            } else {
                novoEnd = dateString;
            }
        }

        setStartDate(novoStart);
        setEndDate(novoEnd);
        atualizarMarcacoes(novoStart, novoEnd, occupiedDates);
    };

    const atualizarMarcacoes = (start: string | null, end: string | null, ocupadas: any) => {
        let novasMarcacoes = { ...ocupadas };

        if (start) {
            novasMarcacoes[start] = {
                customStyles: {
                    container: {
                        backgroundColor: MAGENTA,
                        borderRadius: 50, 
                    },
                    text: { color: 'white', fontWeight: 'bold' }
                }
            };
            
            if (end) {
                novasMarcacoes[end] = {
                    customStyles: {
                        container: {
                            backgroundColor: MAGENTA,
                            borderRadius: 50, 
                        },
                        text: { color: 'white', fontWeight: 'bold' }
                    }
                };

                let current = addDays(start, 1);
                while (current < end) {
                    if (ocupadas[current]) {
                    } else {
                        novasMarcacoes[current] = {
                            customStyles: {
                                container: {
                                    backgroundColor: LIGHT_PINK,
                                    borderRadius: 0, 
                                    width: '100%',   
                                },
                                text: { color: MAGENTA }
                            }
                        };
                    }
                    current = addDays(current, 1);
                }
            }
        }
        setMarkedDates(novasMarcacoes);
    };

    function handleProsseguir() {
        if (!startDate || !endDate) {
            Alert.alert("Selecione as datas", "Por favor, selecione uma data de início e fim.");
            return;
        }

        let current = addDays(startDate, 1);
        let temConflito = false;
        while(current < endDate) {
            if(occupiedDates[current]) {
                temConflito = true;
                break;
            }
            current = addDays(current, 1);
        }

        if (temConflito) {
             Alert.alert("Data indisponível", "O período selecionado contém dias já reservados. Por favor, escolha outras datas.");
             return;
        }

        router.push({
            pathname: "/confirmarReserva",
            params: {
                ...params, 
                dataInicio: startDate,
                dataFim: endDate,
            }
        });
    }

    return (
        <ScrollView className="flex-1 bg-pink-50">
            <View className="p-6 flex-1">
                <View className="flex-row justify-between items-start mb-8">
                    <View>
                        <Text className="text-magenta font-heading text-3xl">disponibilidade</Text>
                        <Text className="text-black font-body text-lg mt-1">{params.titulo}</Text>
                    </View>
                    <TouchableOpacity onPress={() => router.back()}>
                        <Text className="text-magenta font-medium pt-2">voltar</Text>
                    </TouchableOpacity>
                </View>

                <View className="mb-10">
                    {loading ? (
                        <ActivityIndicator color={colors.magenta} />
                    ) : (
                        <Calendar
                            markingType={'custom'}
                            markedDates={markedDates}
                            onDayPress={onDayPress}
                            theme={{
                                calendarBackground: 'transparent',
                                arrowColor: colors.magenta,
                                todayTextColor: colors.magenta,
                                textDayFontFamily: 'Raleway_400Regular',
                                textMonthFontFamily: 'Raleway_700Bold',
                                textDayHeaderFontFamily: 'Raleway_500Medium',
                                monthTextColor: colors.magenta,
                                textSectionTitleColor: '#aaa',
                                textDayFontSize: 16,
                            }}
                            minDate={new Date().toISOString().split('T')[0]}
                        />
                    )}
                </View>

                <View className="flex-row justify-center gap-4 mb-6">
                    <View className="flex-row items-center gap-1">
                        <View className="w-3 h-3 bg-gray-200 border border-gray-300 rounded-sm"/>
                        <Text className="text-xs text-gray-500">Ocupado</Text>
                    </View>
                    <View className="flex-row items-center gap-1">
                        <View className="w-3 h-3 bg-magenta rounded-full"/>
                        <Text className="text-xs text-gray-500">Início/Fim</Text>
                    </View>
                </View>

                <TouchableOpacity 
                    className={`bg-magenta py-4 rounded-full items-center ${(!startDate || !endDate) ? 'opacity-50' : ''}`}
                    onPress={handleProsseguir}
                    disabled={!startDate || !endDate}
                >
                    <Text className="text-white font-bold text-xl">
                        prosseguir
                    </Text>
                </TouchableOpacity>

            </View>
        </ScrollView>
    );
}