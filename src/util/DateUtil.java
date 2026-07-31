package util;

import java.text.DateFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.GregorianCalendar;
import java.util.regex.Pattern;
import java.util.regex.Matcher;

public class DateUtil {

	/**
	 * huangdan
	 */
	public static final String Ext_DEFAULT_PATTERN = "MM/dd/yyyy";
	/**
	 * 
	 */
	public static final String YMD_PATTERN = "yyyy-MM-dd";
	/**
	 * 
	 */
	public static final String HMS_PATTERN = "HH:mm:ss";
	/**
	 *
	 */
	public static final String YMDHMS_PATTERN = "yyyy-MM-dd HH:mm:ss";

	/**
	 * 
	 * 
	 * @return
	 */
	public static Date getDate() {
		Calendar cl=Calendar.getInstance();
		cl.set(Calendar.MILLISECOND, 0);
		return cl.getTime();
	}

	/**
	 * 
	 * 
	 * @return
	 */
	public static String currentYMDDateStr() {
		return format(getDate(), YMD_PATTERN);
	}

	/**
	 * 
	 * 
	 * @return
	 */
	public static String currentYMDHMSDateStr() {
		return format(getDate(), YMDHMS_PATTERN);
	}

	/**
	 * 
	 * 
	 * @return
	 */
	public static String currentHMSDateStr() {
		return format(getDate(), HMS_PATTERN);
	}

	/**
	 * 
	 * 
	 * @param date
	 * @param pattern
	 * @return
	 */
	public static String format(final Date date, final String pattern) {
		if (date == null) {
			return "";
		}
		DateFormat df = new SimpleDateFormat(pattern);
		return df.format(date);
	}

	/**
	 * 
	 * 
	 * @param date
	 * @return
	 */
	public static String formatYMDDateStr(final Date date) {
		return format(date, YMD_PATTERN);
	}

	/**
	 *
	 * 
	 * @param date
	 * @return
	 */
	public static String formatYMDHMSDateStr(final Date date) {
		return format(date, YMDHMS_PATTERN);
	}

	/**
	 *
	 * 
	 * @param dateStr
	 * @param pattern
	 * @return
	 */
	public static Date parse(final String dateStr, final String pattern) {
		try {
			if ("".equals(dateStr) || dateStr == null) {
				return null;
			}
			SimpleDateFormat df = new SimpleDateFormat(pattern);
			return df.parse(dateStr);
		} catch (ParseException e) {
			e.printStackTrace();
			return null;
		}
	}

	/**
	 *
	 * 
	 * @param dateStr
	 * @return Date
	 */
	public static Date parseDefaultDate(final String dateStr) {
		return parse(dateStr, parsePattern(dateStr));
	}

	/**
	 * 
	 * 
	 * @param dateStr
	 * @return Date
	 */
	public static Date parseFullDate(final String dateStr) {
		return parse(dateStr, YMDHMS_PATTERN);
	}

	/**
	 * 
	 * 
	 * @param dateStr
	 * @return
	 */
	private static String parsePattern(String dateStr) {
		String pattern = "";
		boolean b = false;
		String ext = "(\\d{2}/){2}\\d{4}";
		@SuppressWarnings("unused")
		String def = "\\d{4}(-\\d{2}){2}";
		try {
			Pattern compiler = Pattern.compile(ext);
			Matcher m = compiler.matcher(dateStr);
			b = m.matches();
			if (b) {
				pattern = Ext_DEFAULT_PATTERN;
			} else {
				pattern = YMD_PATTERN;
			}
		} catch (Exception e) {
		}
		return pattern;
	}
	/**
	 *
	 * @param d1 
	 * @param d2
	 * @return
	 */
	public static int getDaysBetween(Date d1, Date d2) {
		Calendar c1 = new GregorianCalendar();
		Calendar c2 = new GregorianCalendar();
		c1.setTime(d1);
		c2.setTime(d2);

		if (c1.after(c2)) { 
			Calendar swap = c1;
			c1 = c2;
			c2 = swap;
		}
		int days = 0;
		int y1 = c1.get(Calendar.YEAR);
		int y2 = c2.get(Calendar.YEAR);
		if(y1==y2){
			days = c2.get(Calendar.DAY_OF_YEAR) - c1.get(Calendar.DAY_OF_YEAR);
		}else{
			days = c1.getActualMaximum(Calendar.DAY_OF_YEAR) - c1.get(Calendar.DAY_OF_YEAR);
			int count = 1;
			Date c1Date = c1.getTime();
			c1.add(Calendar.YEAR, count++);
			while(c1.get(Calendar.YEAR) != y2) {
			    days += c1.getActualMaximum(Calendar.DAY_OF_YEAR);
			    c1.setTime(c1Date);
			    c1.add(Calendar.YEAR, count++);
			}
			days += c2.get(Calendar.DAY_OF_YEAR);
		}
		return days;
	}
	

	public static Date addDay(java.util.Date date, int days) {
		if (date == null) {
			return null;
		}

		Calendar cal = Calendar.getInstance();
		cal.setTime(date);
		cal.add(Calendar.DATE, days);

		return cal.getTime();

	}
	
	public static void main(String[] args) {
		
		
//		String str = null;
//		String s2 = "2011-09-20";
//		@SuppressWarnings("unused")
//		SimpleDateFormat sf = new SimpleDateFormat(Ext_DEFAULT_PATTERN);
//		try {
//			System.out.println(parsePattern(str));
//			System.out.println(parse(s2, YMD_PATTERN));
//
//		} catch (Exception e) {
//		}
		System.out.println(currentYMDDateStr());

	}

}
