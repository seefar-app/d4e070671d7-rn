import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  Pressable,
  Alert,
  Image 
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

type VerificationStep = 'intro' | 'document' | 'selfie' | 'review';

export default function KYCScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [step, setStep] = useState<VerificationStep>('intro');
  const [documentImage, setDocumentImage] = useState<string | null>(null);
  const [selfieImage, setSelfieImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const pickDocument = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission Required', 'Camera access is needed for identity verification.');
      return;
    }
    
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 10],
      quality: 0.8,
    });
    
    if (!result.canceled) {
      setDocumentImage(result.assets[0].uri);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setStep('selfie');
    }
  };
  
  const takeSelfie = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission Required', 'Camera access is needed for identity verification.');
      return;
    }
    
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
      cameraType: ImagePicker.CameraType.front,
    });
    
    if (!result.canceled) {
      setSelfieImage(result.assets[0].uri);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setStep('review');
    }
  };
  
  const submitVerification = async () => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000));
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      Alert.alert(
        'Verification Submitted',
        'Your documents are being reviewed. This usually takes 1-2 business days.',
        [
          { text: 'OK', onPress: () => router.replace('/(auth)/login') }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to submit verification. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const renderIntro = () => (
    <Animated.View entering={FadeInDown.duration(600)} style={styles.stepContainer}>
      <LinearGradient
        colors={['rgba(217, 119, 6, 0.15)', 'rgba(245, 158, 11, 0.05)']}
        style={styles.introCard}
      >
        <View style={styles.introIconContainer}>
          <Ionicons name="shield-checkmark" size={48} color="#f59e0b" />
        </View>
        <Text style={styles.introTitle}>Identity Verification</Text>
        <Text style={styles.introDescription}>
          To comply with regulations and keep your account secure, we need to verify your identity.
          This process is quick and your data is encrypted.
        </Text>
      </LinearGradient>
      
      <View style={styles.requirementsList}>
        <Text style={styles.requirementsTitle}>You'll need:</Text>
        
        <View style={styles.requirementItem}>
          <View style={styles.requirementIcon}>
            <Ionicons name="card-outline" size={24} color="#4ade80" />
          </View>
          <View style={styles.requirementText}>
            <Text style={styles.requirementLabel}>Government-issued ID</Text>
            <Text style={styles.requirementDesc}>Passport, Driver's License, or National ID</Text>
          </View>
        </View>
        
        <View style={styles.requirementItem}>
          <View style={styles.requirementIcon}>
            <Ionicons name="camera-outline" size={24} color="#4ade80" />
          </View>
          <View style={styles.requirementText}>
            <Text style={styles.requirementLabel}>A clear selfie</Text>
            <Text style={styles.requirementDesc}>Well-lit photo of your face</Text>
          </View>
        </View>
        
        <View style={styles.requirementItem}>
          <View style={styles.requirementIcon}>
            <Ionicons name="time-outline" size={24} color="#4ade80" />
          </View>
          <View style={styles.requirementText}>
            <Text style={styles.requirementLabel}>2 minutes</Text>
            <Text style={styles.requirementDesc}>Quick and simple process</Text>
          </View>
        </View>
      </View>
      
      <Button
        title="Start Verification"
        onPress={() => setStep('document')}
        icon="arrow-forward"
        iconPosition="right"
        fullWidth
        size="lg"
      />
      
      <Pressable onPress={() => router.replace('/(auth)/login')} style={styles.skipButton}>
        <Text style={styles.skipText}>Skip for now</Text>
      </Pressable>
    </Animated.View>
  );
  
  const renderDocumentStep = () => (
    <Animated.View entering={FadeInRight.duration(600)} style={styles.stepContainer}>
      <View style={styles.stepHeader}>
        <View style={styles.stepIndicator}>
          <Text style={styles.stepNumber}>1</Text>
        </View>
        <Text style={styles.stepTitle}>Scan Your ID</Text>
      </View>
      
      <Text style={styles.stepDescription}>
        Take a clear photo of your government-issued ID. Make sure all corners are visible and the text is readable.
      </Text>
      
      <Pressable onPress={pickDocument} style={styles.uploadArea}>
        {documentImage ? (
          <Image source={{ uri: documentImage }} style={styles.uploadedImage} />
        ) : (
          <>
            <View style={styles.uploadIcon}>
              <Ionicons name="camera" size={32} color="#f59e0b" />
            </View>
            <Text style={styles.uploadText}>Tap to take photo</Text>
            <Text style={styles.uploadHint}>Use your camera to capture your ID</Text>
          </>
        )}
      </Pressable>
      
      <View style={styles.tips}>
        <Text style={styles.tipsTitle}>Tips for a good photo:</Text>
        <Text style={styles.tipItem}>• Place ID on a flat, dark surface</Text>
        <Text style={styles.tipItem}>• Ensure good lighting</Text>
        <Text style={styles.tipItem}>• Avoid glare and shadows</Text>
      </View>
      
      {documentImage && (
        <Button
          title="Continue"
          onPress={() => setStep('selfie')}
          icon="arrow-forward"
          iconPosition="right"
          fullWidth
          size="lg"
        />
      )}
    </Animated.View>
  );
  
  const renderSelfieStep = () => (
    <Animated.View entering={FadeInRight.duration(600)} style={styles.stepContainer}>
      <View style={styles.stepHeader}>
        <View style={styles.stepIndicator}>
          <Text style={styles.stepNumber}>2</Text>
        </View>
        <Text style={styles.stepTitle}>Take a Selfie</Text>
      </View>
      
      <Text style={styles.stepDescription}>
        We'll compare your selfie with your ID photo to verify your identity.
      </Text>
      
      <Pressable onPress={takeSelfie} style={styles.selfieArea}>
        {selfieImage ? (
          <Image source={{ uri: selfieImage }} style={styles.selfieImage} />
        ) : (
          <>
            <View style={styles.selfieGuide}>
              <Ionicons name="person" size={64} color="#334155" />
            </View>
            <Text style={styles.uploadText}>Tap to take selfie</Text>
          </>
        )}
      </Pressable>
      
      <View style={styles.tips}>
        <Text style={styles.tipsTitle}>Selfie requirements:</Text>
        <Text style={styles.tipItem}>• Face the camera directly</Text>
        <Text style={styles.tipItem}>• Remove glasses and hats</Text>
        <Text style={styles.tipItem}>• Use good lighting</Text>
      </View>
      
      {selfieImage && (
        <Button
          title="Continue to Review"
          onPress={() => setStep('review')}
          icon="arrow-forward"
          iconPosition="right"
          fullWidth
          size="lg"
        />
      )}
    </Animated.View>
  );
  
  const renderReview = () => (
    <Animated.View entering={FadeInRight.duration(600)} style={styles.stepContainer}>
      <View style={styles.stepHeader}>
        <View style={[styles.stepIndicator, { backgroundColor: '#22c55e' }]}>
          <Ionicons name="checkmark" size={20} color="#fff" />
        </View>
        <Text style={styles.stepTitle}>Review & Submit</Text>
      </View>
      
      <Text style={styles.stepDescription}>
        Please review your submitted photos before final submission.
      </Text>
      
      <View style={styles.reviewImages}>
        <View style={styles.reviewImageContainer}>
          <Text style={styles.reviewImageLabel}>ID Document</Text>
          <Image source={{ uri: documentImage! }} style={styles.reviewImage} />
          <Pressable onPress={() => setStep('document')} style={styles.retakeButton}>
            <Ionicons name="camera" size={16} color="#f59e0b" />
            <Text style={styles.retakeText}>Retake</Text>
          </Pressable>
        </View>
        
        <View style={styles.reviewImageContainer}>
          <Text style={styles.reviewImageLabel}>Selfie</Text>
          <Image source={{ uri: selfieImage! }} style={styles.reviewImage} />
          <Pressable onPress={() => setStep('selfie')} style={styles.retakeButton}>
            <Ionicons name="camera" size={16} color="#f59e0b" />
            <Text style={styles.retakeText}>Retake</Text>
          </Pressable>
        </View>
      </View>
      
      <View style={styles.privacyNotice}>
        <Ionicons name="lock-closed" size={20} color="#4ade80" />
        <Text style={styles.privacyText}>
          Your data is encrypted and will only be used for verification purposes.
        </Text>
      </View>
      
      <Button
        title="Submit Verification"
        onPress={submitVerification}
        loading={isLoading}
        icon="shield-checkmark"
        fullWidth
        size="lg"
      />
    </Animated.View>
  );
  
  const renderStep = () => {
    switch (step) {
      case 'intro':
        return renderIntro();
      case 'document':
        return renderDocumentStep();
      case 'selfie':
        return renderSelfieStep();
      case 'review':
        return renderReview();
    }
  };
  
  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Back Button */}
        {step !== 'intro' && (
          <Pressable 
            onPress={() => {
              if (step === 'document') setStep('intro');
              else if (step === 'selfie') setStep('document');
              else if (step === 'review') setStep('selfie');
            }} 
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#f1f5f9" />
          </Pressable>
        )}
        
        {/* Progress indicator */}
        {step !== 'intro' && (
          <View style={styles.progress}>
            <View style={[styles.progressDot, step !== 'intro' && styles.progressDotActive]} />
            <View style={[styles.progressLine, (step === 'selfie' || step === 'review') && styles.progressLineActive]} />
            <View style={[styles.progressDot, (step === 'selfie' || step === 'review') && styles.progressDotActive]} />
            <View style={[styles.progressLine, step === 'review' && styles.progressLineActive]} />
            <View style={[styles.progressDot, step === 'review' && styles.progressDotActive]} />
          </View>
        )}
        
        {renderStep()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#1e293b',
    marginBottom: 16,
  },
  progress: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#1e293b',
  },
  progressDotActive: {
    backgroundColor: '#f59e0b',
  },
  progressLine: {
    width: 60,
    height: 2,
    backgroundColor: '#1e293b',
  },
  progressLineActive: {
    backgroundColor: '#f59e0b',
  },
  stepContainer: {
    flex: 1,
  },
  introCard: {
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: 'rgba(217, 119, 6, 0.3)',
  },
  introIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(217, 119, 6, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  introTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#f1f5f9',
    marginBottom: 12,
  },
  introDescription: {
    fontSize: 15,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 24,
  },
  requirementsList: {
    marginBottom: 32,
  },
  requirementsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f1f5f9',
    marginBottom: 16,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  requirementIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  requirementText: {
    flex: 1,
  },
  requirementLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  requirementDesc: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  skipButton: {
    alignItems: 'center',
    marginTop: 16,
  },
  skipText: {
    fontSize: 15,
    color: '#64748b',
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepIndicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f59e0b',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  stepDescription: {
    fontSize: 15,
    color: '#94a3b8',
    lineHeight: 24,
    marginBottom: 24,
  },
  uploadArea: {
    backgroundColor: '#0f172a',
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#334155',
    padding: 32,
    alignItems: 'center',
    marginBottom: 24,
  },
  uploadIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(217, 119, 6, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  uploadText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 4,
  },
  uploadHint: {
    fontSize: 13,
    color: '#64748b',
  },
  uploadedImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  selfieArea: {
    backgroundColor: '#0f172a',
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#334155',
    padding: 32,
    alignItems: 'center',
    marginBottom: 24,
    aspectRatio: 1,
    maxHeight: 300,
  },
  selfieGuide: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#334155',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  selfieImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  tips: {
    backgroundColor: '#0f172a',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 12,
  },
  tipItem: {
    fontSize: 13,
    color: '#94a3b8',
    marginBottom: 4,
  },
  reviewImages: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  reviewImageContainer: {
    flex: 1,
  },
  reviewImageLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#94a3b8',
    marginBottom: 8,
  },
  reviewImage: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    marginBottom: 8,
  },
  retakeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  retakeText: {
    fontSize: 13,
    color: '#f59e0b',
    fontWeight: '600',
  },
  privacyNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    gap: 12,
  },
  privacyText: {
    flex: 1,
    fontSize: 13,
    color: '#4ade80',
    lineHeight: 20,
  },
});