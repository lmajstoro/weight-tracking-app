import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { Colors } from '@shared/constants/colors';

interface PrivacyPolicyProps {
  onClose: () => void;
}

export function PrivacyPolicy({ onClose }: PrivacyPolicyProps) {
  return (
    <Modal
      visible={true}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.title}>Privacy Policy</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content}>
            <Text style={styles.sectionTitle}>Data Storage</Text>
            <Text style={styles.text}>
              All data entered into this application is stored locally on your device only. 
              No data is transmitted, shared, or stored externally. Your information remains 
              completely private and under your control.
            </Text>

            <Text style={styles.sectionTitle}>No Cloud Services</Text>
            <Text style={styles.text}>
              This application does not use any cloud storage services, external APIs, or 
              backend servers. All data is stored directly on your device using local storage.
            </Text>

            <Text style={styles.sectionTitle}>Data Access</Text>
            <Text style={styles.text}>
              Only you have access to your data. The application does not collect, transmit, 
              or share any personal information with third parties.
            </Text>

            <Text style={styles.sectionTitle}>Data Deletion</Text>
            <Text style={styles.text}>
              You can delete all data at any time by uninstalling the application. All data 
              will be permanently removed from your device.
            </Text>

            <Text style={styles.sectionTitle}>No Medical Advice</Text>
            <Text style={styles.text}>
              This application is for tracking purposes only and does not provide medical 
              advice, diagnosis, or treatment recommendations. Always consult with a healthcare 
              professional for medical guidance.
            </Text>

            <Text style={styles.lastUpdated}>Last Updated: {new Date().toLocaleDateString()}</Text>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(41, 50, 65, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
  },
  closeButton: {
    fontSize: 24,
    color: Colors.textSecondary,
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 20,
    marginBottom: 10,
  },
  text: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: 15,
  },
  lastUpdated: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 20,
    fontStyle: 'italic',
  },
});

