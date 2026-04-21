import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Alert, Button, Image, StyleSheet, View } from 'react-native';

export default function App() {
  // 1. 定義 State，型別設定為字串或 null
  const [image, setImage] = useState<string | null>(null);

  // 2. 選擇圖片的函式
  const pickImage = async () => {
    // 請求相簿權限
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('需要權限', '抱歉，我們需要相簿權限才能更換圖片。');
      return;
    }

    // 開啟相簿
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images, // 只選圖片
      allowsEditing: true, // 允許剪裁
      aspect: [4, 3],
      quality: 1,
    });

    // 如果使用者沒有取消，就設定圖片路徑
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      {/* 3. Image 元件：如果有 image 就顯示選取的，否則顯示預設圖 */}
      <Image
        source={
          image 
            ? { uri: image } 
            : require('../assets/images/react-logo.png') // 確保你的路徑下有這張圖
        }
        style={styles.image}
      />

      {/* 4. 按鈕元件 */}
      <Button title="選取圖片" onPress={pickImage} />
    </View>
  );
}

// 5. 樣式表（這是你之前漏掉的重點！）
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: 20,
    borderRadius: 10, // 加點圓角比較好看
    resizeMode: 'contain',
  },
});