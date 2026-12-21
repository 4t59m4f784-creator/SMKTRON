/* SPDX-License-Identifier: GPL-3.0-only. Host capture of the real loader. */
#include <stdint.h>
#include <stdio.h>
#include <assert.h>
static uint16_t px[240][240];
static uint32_t fm1_lcd_timeouts;
static void lcd_init(void){}
static void lcd_sync(void){}
static void lcd_fill(unsigned x,unsigned y,unsigned w,unsigned h,uint16_t c){
 assert(w && h && x+w<=240 && y+h<=240);
 for(unsigned j=y;j<y+h;j++)for(unsigned i=x;i<x+w;i++)px[j][i]=c;
}
static void lcd_blit(unsigned x,unsigned y,unsigned w,unsigned h,uint16_t *data){
 assert(w<=204 && h==1);
 for(unsigned i=0;i<w;i++)lcd_fill(x+i,y,1,1,(data[i]>>8)|(data[i]<<8));
}
#include "../firmware/firmware/loader/ldr_screen.c"
static void capture(const char *file){
 assert(!ldr_missing);
 FILE *f=fopen(file,"wb");assert(f);
 fprintf(f,"P6\n240 240\n255\n");
 for(unsigned y=0;y<240;y++)for(unsigned x=0;x<240;x++){
  unsigned c=px[y][x];fputc((c>>11)*255/31,f);fputc(((c>>5)&63)*255/63,f);fputc((c&31)*255/31,f);
 }
 fclose(f);
}
int main(void){
 ldr_screen();for(int i=0;i<86;i++)ldr_anim(i*60);
 capture("wait.ppm");
 for(unsigned i=1;i<=153;i++){
   ldr_bar(i,153);assert(ldr_pct==i*100/153);assert(ldr_lit==i*20/153);
   if(i==104)capture("writing.ppm");
 }
 capture("end.ppm");ldr_failed();capture("retry.ppm");
 ldr_bar(1,100);assert(ldr_pct==1&&ldr_lit==0&&!ldr_missing);return 0;
}
