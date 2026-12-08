import { describe, expect, it } from 'vitest';
import { parseCidr } from '../../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/network-engine.js';

// Korunan motorun gerçek davranışı; yeni ağ modülü veya onaylı şirket tasarımı değildir.
describe('Mevcut ağ motorunun adres havuzu hesabı', () => {
  it('istemci adresinden ağ sınırını, yayın adresini ve kullanılabilir havuzu bulur', () => {
    expect(parseCidr('192.0.2.73/26')).toMatchObject({
      cidr: '192.0.2.64/26',
      maskStr: '255.255.255.192',
      networkStr: '192.0.2.64',
      broadcastStr: '192.0.2.127',
      gatewayStr: '192.0.2.65',
      usableHosts: 62,
      maxClientHosts: 61,
    });
  });

  it('küçük havuzda ağ geçidi için bir adres ayırır', () => {
    expect(parseCidr('192.0.2.1/30')).toMatchObject({
      usableHosts: 2,
      maxClientHosts: 1,
    });
  });

  it.each(['300.0.2.1/24', '192.0.2.1', '', null])(
    'bozuk girdiyi geçerli ağ saymaz: %s', (input) => {
      expect(parseCidr(input)).toBeNull();
    },
  );
});
