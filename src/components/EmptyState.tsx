import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { Spacing } from '@/constants/theme';

interface EmptyStateProps {
    title?: string;
    message?: string;
}

export default function EmptyState({ 
    title = 'No Music Found', 
    message = 'Your archive is currently empty.' 
}: EmptyStateProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    return (
        <View style={styles.container}>
            <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#000000' }]}>
                {title}
            </Text>
            <Text style={[styles.message, { color: isDark ? '#9CA3AF' : '#6B7280' }]}>
                {message}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: Spacing.xl,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 40,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: Spacing.xs,
        textAlign: 'center',
    },
    message: {
        fontSize: 14,
        textAlign: 'center',
    },
});