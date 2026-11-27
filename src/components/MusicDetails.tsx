import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Music } from '@/types';
import { useTheme } from '@/hooks/use-theme';
import { Spacing, FontSize, Radius } from '@/constants/theme';

type MusicDetailsProps = {
    music: Music;
};

export default function MusicDetails({ music }: MusicDetailsProps) {
    const theme = useTheme();

    const router = useRouter();

    return (
        <ScrollView 
            style={{ backgroundColor: theme.background }}
            contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}
        >
            <View style={[styles.centeredWrapper, { backgroundColor: theme.background }]}>
                {/* 16:9 Photo Header */}
                {music.image ? (
                    <Image source={{ uri: music.image }} style={styles.image} />
                ) : (
                    <View style={[styles.image, styles.placeholderContainer, { backgroundColor: theme.border }]}>
                        <Text style={[styles.placeholderText, { color: theme.muted }]}>No Image Available</Text>
                    </View>
                )}

                <View style={[styles.contentContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
                    <Text style={[styles.title, { color: theme.text }]}>{music.title}</Text>
                    <Text style={[styles.artist, { color: theme.muted }]}>{music.artist}</Text>

                    <View style={styles.statsRow}>
                        <View style={[styles.statBox, { backgroundColor: theme.background, borderColor: theme.border }]}>
                            <Text style={[styles.statLabel, { color: theme.muted }]}>Format</Text>
                            <Text style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
                                {music.format.toUpperCase()}
                            </Text>
                        </View>

                        <View style={[styles.statBox, { backgroundColor: theme.background, borderColor: theme.border }]}>
                            <Text style={[styles.statLabel, { color: theme.muted }]}>Year</Text>
                            <Text style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
                                {music.releaseYear}
                            </Text>
                        </View>

                        <View style={[styles.statBox, { backgroundColor: theme.background, borderColor: theme.border }]}>
                            <Text style={[styles.statLabel, { color: theme.muted }]}>Rating</Text>
                            <Text style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
                                {music.rating} ★
                            </Text>
                        </View>

                        <View style={[styles.statBox, { backgroundColor: theme.background, borderColor: theme.border }]}>
                            <Text style={[styles.statLabel, { color: theme.muted }]}>Cond.</Text>
                            <Text style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
                                {music.condition}/10
                            </Text>
                        </View>
                    </View>

                    {music.notes && (
                        <View style={[styles.notesContainer, { backgroundColor: theme.background, borderColor: theme.border }]}>
                            <Text style={[styles.notesTitle, { color: theme.text }]}>Notes</Text>
                            <Text style={[styles.notesText, { color: theme.muted }]}>{music.notes}</Text>
                        </View>
                    )}

                    <Pressable
                    onPress={() => router.replace('/')}
                    style={({ pressed }) => [
                        styles.backButton,
                        { backgroundColor: theme.primary, opacity: pressed ? 0.75 : 1 },
                    ]}
                    >
                    <Text style={[styles.backButtonText, { color: theme.onPrimary }]}>
                        Back to the list
                    </Text>
                    </Pressable>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingBottom: Spacing.xl,
    },
    centeredWrapper: {
        width: '100%',
        maxWidth: 600,
        alignSelf: 'center',
    },
    image: {
        width: '100%',
        aspectRatio: 16 / 9,
        resizeMode: 'cover',
    },
    placeholderContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        fontSize: FontSize.body,
        fontWeight: '600',
    },
    contentContainer: {
        padding: Spacing.lg,
        margin: Spacing.md,
        borderRadius: Radius.md,
        borderWidth: 1,
    },
    title: {
        fontSize: FontSize.hero,
        fontWeight: 'bold',
        marginBottom: Spacing.xs,
    },
    artist: {
        fontSize: FontSize.title,
        marginBottom: Spacing.md,
    },
    statsRow: {
        flexDirection: 'row',
        gap: Spacing.xs,
        marginBottom: Spacing.md,
    },
    statBox: {
        flex: 1,
        paddingVertical: Spacing.sm,
        paddingHorizontal: Spacing.xs,
        borderRadius: Radius.sm,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: Spacing.xs / 2,
    },
    statLabel: {
        fontSize: FontSize.small,
    },
    statValue: {
        fontSize: FontSize.small,
        fontWeight: 'bold',
    },
    notesContainer: {
        borderRadius: Radius.sm,
        borderWidth: 1,
        padding: Spacing.md,
    },
    notesTitle: {
        fontSize: FontSize.body,
        fontWeight: 'bold',
        marginBottom: Spacing.xs,
    },
    notesText: {
        fontSize: FontSize.body,
        lineHeight: 22,
    },
    backButton: {
        marginTop: Spacing.md,
        paddingVertical: Spacing.sm,
        paddingHorizontal: Spacing.md,
        borderRadius: Radius.md,
        alignItems: 'center',
    },
    backButtonText: {
        fontSize: FontSize.body,
        fontWeight: 'bold',
    },
});