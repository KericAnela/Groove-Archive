import { useState, useEffect } from 'react';
import { Alert, View, Text, FlatList, ActivityIndicator, Pressable, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { Link, Stack, useRouter } from 'expo-router';
import MusicCard from '@/components/MusicCard';
import CollectionSummary from '@/components/SummaryRow';
import EmptyState from '@/components/EmptyState';
import { fetchMusic } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import { FontSize, Spacing } from '@/constants/theme';

export default function HomeScreen() {
    const router = useRouter();
    const theme = useTheme();

    const { width } = useWindowDimensions();
    
    const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading');
    const [musicItems, setMusicItems] = useState<any[]>([]);
    const [refreshing, setRefreshing] = useState(false);
    
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortBy, setSortBy] = useState<'default' | 'newest' | 'longest'>('default');

    const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
    const cardWidth = (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

    const categories = ['All', 'Vinyl', 'Cassette', 'CD'];

    const visibleItems = selectedCategory === 'All' 
        ? musicItems 
        : musicItems.filter(item => item.format === selectedCategory);

    const filteredMusic = [...visibleItems].sort((a, b) => {
        if (sortBy === 'newest') {
            return (b.year || 0) - (a.year || 0);
        }
        if (sortBy === 'longest') {
            return (b.duration || 0) - (a.duration || 0);
        }
        return 0;
    });

    const loadArchive = async (shouldFail = false) => {
        setStatus('loading');
        try {
            const data = await fetchMusic({ fail: shouldFail });
            setMusicItems(data);
            setStatus('ready');
        } catch (error) {
            setStatus('error');
        }
    };

    const handleRefresh = async () => {
        setRefreshing(true);
        try {
            const data = await fetchMusic();
            setMusicItems(data);
        } catch (error) {
            // Keeps existing items visible if refresh fails
        } finally {
            setRefreshing(false);
        }
    };

    const handleDeleteItem = (itemToDelete: any) => {
        Alert.alert(
            "Delete Item",
            `Are you sure you want to delete "${itemToDelete.title || 'this item'}"?`,
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Delete", 
                    style: "destructive", 
                    onPress: () => {
                        setMusicItems(prevItems => prevItems.filter(item => item !== itemToDelete));
                    }
                }
            ]
        );
    };

    useEffect(() => {
        loadArchive();
    }, []);

    return (
        <View style={styles.screen}>
            <Stack.Screen
                options={{
                    title: 'Groove Archive',
                    headerRight: () => (
                        <Link
                            href="/new-album"
                            style={[styles.addLink, { color: theme.primary }]}
                        >
                            Add
                        </Link>
                    ),
                }}
            />
            
            {/* 1. LOADING STATE */}
            {status === 'loading' && (
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color="#fff" />
                </View>
            )}

            {/* 2. ERROR STATE */}
            {status === 'error' && (
                <View style={styles.centerContainer}>
                    <Text style={styles.errorText}>Could not load music archive</Text>
                    <Pressable 
                        style={({ pressed }) => [styles.retryButton, { opacity: pressed ? 0.7 : 1 }]}
                        onPress={() => loadArchive(false)}
                    >
                        <Text style={styles.retryButtonText}>Try again</Text>
                    </Pressable>
                </View>
            )}

            {/* 3. READY STATE */}
            {status === 'ready' && (
                <FlatList
                    style={{ flex: 1 }}
                    key={columns}
                    data={filteredMusic}
                    numColumns={columns}
                    keyExtractor={(_, index) => index.toString()}
                    contentContainerStyle={styles.container}
                    columnWrapperStyle={columns > 1 ? styles.columnWrapper : undefined}
                    
                    ListHeaderComponent={
                        <View style={styles.headerContainer}>
                            <CollectionSummary items={musicItems} />
                            
                            <ScrollView 
                                horizontal 
                                showsHorizontalScrollIndicator={false} 
                                contentContainerStyle={styles.chipScrollContainer}
                            >
                                {categories.map((cat) => {
                                    const isSelected = selectedCategory === cat;
                                    return (
                                        <Pressable
                                            key={cat}
                                            style={[
                                                styles.chip,
                                                isSelected && styles.selectedChip
                                            ]}
                                            onPress={() => setSelectedCategory(cat)}
                                        >
                                            <Text style={[
                                                styles.chipText,
                                                isSelected && styles.selectedChipText
                                            ]}>
                                                {cat}
                                            </Text>
                                        </Pressable>
                                    );
                                })}
                            </ScrollView>
                        </View>
                    }
                    
                    ListEmptyComponent={
                        <EmptyState 
                            title="No items found" 
                            message={`No music found for category "${selectedCategory}".`} 
                        />
                    }
                    
                    refreshing={refreshing}
                    onRefresh={handleRefresh}
                    renderItem={({ item }) => (
                        <MusicCard
                            music={item}
                            style={{ width: cardWidth }}
                            onPress={() =>
                            router.push({ pathname: '/[id]', params: { id: String(item.id) } })
                            }
                            onLongPress={() => handleDeleteItem(item)}
                        />
                    )}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
    },
    addLink: {
        fontSize: FontSize.body,
        fontWeight: '600',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: Spacing.xl,
        gap: Spacing.md,
    },
    errorText: {
        fontSize: 16,
        color: '#fff',
        textAlign: 'center',
        fontWeight: '600',
    },
    retryButton: {
        backgroundColor: '#000000',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        marginTop: 8,
    },
    retryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
    container: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        gap: Spacing.md,
    },
    columnWrapper: {
        gap: Spacing.md,
    },
    headerContainer: {
        marginBottom: Spacing.sm,
        gap: Spacing.md,
    },
    chipScrollContainer: {
        gap: Spacing.sm,
        paddingVertical: Spacing.xs,
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#27201D',
        borderWidth: 1,
        borderColor: '#3D322E',
    },
    selectedChip: {
        backgroundColor: '#000000',
        borderColor: '#fff',
    },
    chipText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#fff',
    },
    selectedChipText: {
        color: '#FFFFFF',
    },
});