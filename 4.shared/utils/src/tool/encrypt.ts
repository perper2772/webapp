import { Md5 } from 'ts-md5'
import CryptoJS from 'crypto-js'
export const md5 = (text: string): string => {
  const md5: any = new Md5()
  md5.appendAsciiStr(text)
  return md5.end()
}

export const EncryptB64 = (textString: string) => {
  try {
    var wordArray = CryptoJS.enc.Utf8.parse(textString)
    var encrypted = CryptoJS.enc.Base64.stringify(wordArray)
    return encrypted.toString()
  } catch (e) {
    return textString
  }
}

export const DecryptB64 = (textString: string) => {
  try {
    var words = CryptoJS.enc.Base64.parse(textString)
    return words.toString(CryptoJS.enc.Utf8)
  } catch (e) {
    console.error(e)
    return textString
  }
}

// DES加密函数
export function EncryptDES(data: string, key: string) {
  // 使用DES算法对数据进行加密
  var encrypted = CryptoJS.DES.encrypt(data, CryptoJS.enc.Utf8.parse(key), {
    mode: CryptoJS.mode.ECB, // 使用ECB模式
    padding: CryptoJS.pad.Pkcs7, // 使用PKCS7填充方式
  })
  return encrypted.toString() // 返回加密后的字符串
}

// DES解密函数
export function DecryptDES(content: string, key: string) {
  var bytes = CryptoJS.DES.decrypt(content, CryptoJS.enc.Utf8.parse(key), {
    mode: CryptoJS.mode.ECB, // 使用ECB模式
    padding: CryptoJS.pad.Pkcs7, // 使用PKCS7填充方式
  })
  // 将解密后的字节数组转换为UTF-8编码的字符串，并返回
  var decryptResult = bytes.toString(CryptoJS.enc.Utf8)
  return decryptResult.toString()
}
