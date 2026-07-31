package util;

import java.io.IOException;
import java.io.StringWriter;
import java.text.SimpleDateFormat;

import org.codehaus.jackson.map.ObjectMapper;
import org.codehaus.jackson.map.SerializationConfig;


public final class JacksonUtil {

	private static ObjectMapper objectMapper;
	private static SimpleDateFormat simpleDateFormat;
	
	static {
		objectMapper = new ObjectMapper();
		simpleDateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
	}
	
	public static String getJsonFromEntity(Object bean,String pattern){
		StringWriter stringWriter = new StringWriter();
		try {
			if(pattern != null){
				simpleDateFormat.applyPattern(pattern);
			}
			objectMapper.configure(SerializationConfig.Feature.WRITE_DATES_AS_TIMESTAMPS, false);
			objectMapper.getSerializationConfig().setDateFormat(simpleDateFormat);
			objectMapper.writeValue(stringWriter, bean);
		} catch (IOException e) {
			e.printStackTrace();
			return "{}";
		}
		
		return stringWriter.toString();
	}
	
	@SuppressWarnings("unchecked")
	public static Object getEntityFromJson(String json, Class clazz, String pattern){
		Object entity = null;
		try {
			if(pattern != null){
				simpleDateFormat.applyPattern(pattern);
			}
			objectMapper.configure(SerializationConfig.Feature.WRITE_DATES_AS_TIMESTAMPS, false);
			objectMapper.getSerializationConfig().setDateFormat(simpleDateFormat);
			objectMapper.getDeserializationConfig().setDateFormat(simpleDateFormat);
			entity = objectMapper.readValue(json, clazz);
		} catch (IOException e) {
			e.printStackTrace();
		}
		return entity;
	}
	
}
