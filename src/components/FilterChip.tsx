import {
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';

type FilterChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export default function FilterChip({
  label,
  selected,
  onPress,
}: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.selectedChip,
        pressed && styles.pressed,
      ]}
    >
      <Text
        style={[
          styles.label,
          selected && styles.selectedLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E3ED',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 9,
    marginRight: 8,
  },

  selectedChip: {
    backgroundColor: '#1D1760',
    borderColor: '#1D1760',
  },

  label: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '600',
  },

  selectedLabel: {
    color: '#FFFFFF',
  },

  pressed: {
    opacity: 0.7,
  },
});