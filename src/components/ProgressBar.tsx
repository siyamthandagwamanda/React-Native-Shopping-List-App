import { StyleSheet, Text, View } from "react-native";

type Props = {
    bought: number;
    total: number;
};

export default function ProgressBar({ bought, total}: Props){
    const percent = total === 0 ? 0 : Math.round((bought / total) * 100);

    return (
        <View style={styles.container}>
            <View style={styles.labels}>
                <Text style={styles.label}>
                    {bought} of {total} bought
                </Text>
                <Text style={styles.percent}>{percent}%</Text>
            </View>
            <View
                style={styles.track}
                accessibilityRole="progressbar"
                accessibilityLabel={`${bought} of ${total} items bought`}
            >
                <View style={[styles.fill, { width: `${percent}%`}]}/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    labels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
    },
    percent: {
        fontSize: 13,
        color: '#2563eb',
    },
    track: {
        height: 8,
        backgroundColor: '#e5e7eb',
        borderRadius: 4,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
        backgroundColor: '#374151',
    }
})