import cx from "classix";

// The frame's icon exports, inlined so this smoke-test component stays a single
// self-contained file. The design's "Background" layers are plain solid fills
// with straight borders, so they live below as Tailwind values instead.
const ICON_SRC = {
  gear: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAqBJREFUeAGNk11IU2EYx9/37GzznOPZpuahD7yYIkrpSmmpFxKrtpsojCyMSG/Eiygh6CbwJsLoRgvyoqvqwgqnk6A0omSyjaPmUdRtOvyYKNl0bbivc3bOMXfahBNj3fhcvfD7vc/753l5IMgpSZIQt3exn+PZekkBI7gS82gIolOv10eyPST3omuSvsfxnGZmatrQUGOsBagUD4YCV3M9aLVaFWWV5S3RCEsVF1H7ijxF57Lff63JbHZnBGZhoTpPjQ4DDHZzsXgF+5v1mkymfuj3+26wSfF1UuTvqyBRpcJw18kK/cfs7jRDv8BwtahWoutICnuYjLGtYNYzz4yNjZ0Dh6zp2enry6u+cVTghUqnk/mZDTONtIVEm8gnVQoEeVpXd35dZgInTLCo4i2C4/hKo/ls1b/h/LCfIQu1/dFIbCmfwEKaAupreg56mVPHqVP5hMaHsPHYKxIjn9E0jWWAOo+8sxsNPr9osvQZDPWPomx8iDp25EqGPejtTTuwK85ynQhKkpEUhHBwcPCg4248AnRFRyX5hb19IZaSRG3mXKxS4eFEtHhnawsA39rqMuN2W2Txu9NZuhLYcMwszN10Tbja/ZsbjqGhd6UyH/022uFe8swhMTaRstpsHhlcamz0R4LBuwgU2jCMMCeSfEdz822/zAOh6Od01DLgmqFXaNpx6O8Ynxw3e1YXbdC9uHYZAPFNOLztlYQ/QKvV9dUajbZsmZ50PJaAsgGRwBcMx7uiicQtmAF2u72pSEfqWD6lEUSuZzuwWdPS0noQn2GYaqgGw+Hgr26cLKjY3trxDrwf+ABzo4yMfOrJL9Sc8Mx62slyUiohSgb2hL0pywXLk2zvv+0IBkMvlQolftpomKdQKqxCVZB20N253l+xgirgpeNe6gAAAABJRU5ErkJggg==",
  chevronSmall:
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAYAAAB4ka1VAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAKZJREFUeAFNi70KglAAhVUsKESSqKaES41Cm0tD0NbQFL1DYy8QPYJP0NiStLYE0lBRiZB1EyFcKh3CSbji3yB3uOA3HA7f4VBUgc1u758f9qroGFJ021NaYrdSrnLTo/VWiGdxGC9nyZboyfXylEGnwbUBUA8GTP6OtaC1m7mtCc1RFqcDWRJ1fDhBc8jzdfX3dddMgELB9T4zMmL6Uk+DdzhHERrnxEc4dhZsfYkAAAAASUVORK5CYII=",
  chevronLarge:
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAICAYAAADN5B7xAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAStJREFUeAFdjz9Lw1AUxd/rS96LhVYKoojfonNdlG4VkULBZhLBUbA4OtQO/QIuiiAOBiSKYIuFTlFxUaJfw8WaakuN7981FSwxZzrcc3+XezBK6KzTyVoIe9RK+0DJ7mqhMIjnRhLIsMyOlN95zkWeKP4ajerxHP8Z13UJm1vYC0dhXUuOLMYQKIlMA++vFIsTKDUx0zOb4UjUFZdIC3mpCbqQ0TmucO262936B7RuH9c1mIdaafQxfGtW10qV8vJS5SscNiWIjELkqHX3UP0F2t6TzYU6AA3YIMgRvV4DYwzj0KdWg6WZAwQjEOqk7Xk2Pr+5f4+eyGXT5unACGr2YimIl3QcJ0dn54+11mUTUkGq3/+8ooy+gAnbyeWxbNsO6BTdAAzPAnH/B+OehAxuvlrcAAAAAElFTkSuQmCC",
  infoToken:
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAPCAYAAAA71pVKAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAhtJREFUeAGNk8Fv0lAcx18fhZJNoEajqIkUvTTZAUg07mAihhPxUo+7uJJd8GT3F7j/YHiSxBjwRLKYAEtIdEAKSGTOTCiLDYKTNjvI5NAaBKqsVJwhqVjNvqeX7+/z/b73kvcQoNNGcsNLXiUZZaQsW6yIqIExACh0ICoClMHRs8Vri4yeh9MFz/MPSNKXUlVVbjVaPu/CdcK3cINIJzLutti+O39qHuy956qJZMKvLwB1vk7V9jgpn8+7wH+Uy+WoKrcrTTb6zbFshdjlqlI0GvXowfSLdOTV24p/tiBfZmm+wReOj332vCNmQS2PwuEwp4dMGCYMh9+Y2XDg5u34QFHwbDbrR96829H4D/vu0NKSAE6ocrlMoyhCwdO4XTAKPnn6eC2TSa8Zhbvdbs2MYh6oacbtEJgEm8OxbDQjSFKexHA40sbGYagW+oOe4axZr3vn5qwcHI+Ovk7u4P2LsFrB2LgXOC9f9OwfiAD25V7KecFJzwKyLAO7DSfYCkvo/VgyhpswU+jLYScOt7d3Ir3vA2p299X7q0Kz8TFUfFmU9b7rjCuiDPq1lXsr8WPj+eYm1fzUlNjJAwD/0HpsnSiV2FTpdbHNMAz+y0Omw63ylvfKJXfEhFgl5ccwfSC0ambbnDz5Ebjdfo6CmIXWxmpB6n5+GAjcEf8IT1WtV2kUAbTZjILDTueWHXdwmMVcE8VOPBgMFvTsT4u96VXN9nyMAAAAAElFTkSuQmCC",
  infoUrl:
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAPCAYAAAA71pVKAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAklJREFUeAF1kl9oUmEYxj/P0XOmZR5tbVOY5iAarjFqrQwJ6sYuIi+mscEoAm/mhZTdduN90MVuiv6CMh2CSEMmB9sxzHBnGZKpuLbhNiQhaW65dvx3PJ0E4ezgnquP5/097/d+L58AcORecI9dHNffhwVNq0Qs3kN7EFCtUhjdZMo1qh7QDesec3moc/iezd67dtXw/uQJaTW//XNcrdJo+xVKrUY1pNjY2bGIJCiaWksngsHgBW4DkMrlZrYKhXQoRJwHx4hhGEGEjMymspkGEYuNtE2v1zuYzGS2/X6/kgvjEXxqCV+y8JsQ8ag9u7kWbo89Ojb6lKnRLrPZXORCChl2UzmgvMEPR3HiOU1RZ3Act0BCCJos5NcX+dCrF2/sqyurDr7vdDqbpfL+SxhFpoQoipRMZvMXPmS6fctIA0GdPYb5tWSSPOzrVZqgBtOqgy7qVamlGu25J91qlcohgCAIYceGgc/nQ/hAPJFYKe3+VnYLSyVSgCBIHfpzQPX1q9UaPuCw2bbkp08Vu4UNhuuSQbX6A3s57FbIZQ+6QUgPigUCEYzrsQsTyhXYJMwwbugjEZ5rtegZIkaM8MOl4q9PADvqGY3G2Vq11pqY0C+0jc8kac9s/ijP++avgGPE7gVejkZtZIJsuF672l9U0Cl+TX+7IxYhczAMefIb+XfZQmHXYbWWPR4PNqy/fElMM4+oWkO3nss8nL47HTwS/q9QPHJ2QCJ9KxAiQ6IeiUwIi/abdB1UDv6CBt18trwYdLFv3uvw/wDo/edYwKna/gAAAABJRU5ErkJggg==",
};

const FIELD_CLASS = cx(
  "w-full border-2 bg-[#272822] px-4",
  "font-primary-bold text-2xs text-[#737470] placeholder:text-[#737470]"
);

const BUTTON_CLASS = cx(
  "h-[37px] w-[85px] rounded border-none",
  "bg-[#843A17] font-primary-bold text-2xs text-[#8C8078]"
);

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-sm text-[#B5B5B5]">
          UI magician Agent
        </span>
        <button
          type="button"
          aria-label="Open settings"
          className="flex h-4 w-[14px] items-center justify-center"
        >
          <img src={ICON_SRC.gear} alt="" width={14} height={16} />
        </button>
      </div>

      <div className="mt-3 flex min-w-0 items-center gap-2 pl-1">
        <img src={ICON_SRC.chevronSmall} alt="" width={8} height={5} />
        <span className="truncate font-primary-bold text-2xs text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-20 flex items-center gap-1 pl-1.5">
        <img src={ICON_SRC.chevronLarge} alt="" width={12} height={8} />
        <span className="font-primary-bold text-sm text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <label
          htmlFor="test-card-pat"
          className="font-primary-bold text-2xs text-[#A4A4A3]"
        >
          Personal Access Token
        </label>
        <img src={ICON_SRC.infoToken} alt="" width={15} height={15} />
      </div>
      <input
        id="test-card-pat"
        name="test-card-pat"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className={cx(FIELD_CLASS, "mt-3 h-9 border-[#A5ADAD]")}
      />

      <div className="mt-2.5 flex items-center gap-3">
        <label
          htmlFor="test-card-url"
          className="font-primary-bold text-2xs text-[#A3A3A2]"
        >
          Design URL
        </label>
        <img src={ICON_SRC.infoUrl} alt="" width={15} height={15} />
      </div>
      <input
        id="test-card-url"
        name="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className={cx(FIELD_CLASS, "mt-2 h-[37px] border-[#929291]")}
      />

      <div className="mt-5 flex gap-[17px] pl-6">
        <button type="button" className={BUTTON_CLASS}>
          Awesome
        </button>
        <button type="button" className={BUTTON_CLASS}>
          Prepare
        </button>
      </div>

      <span className="mt-12 font-primary-bold text-sm text-[#B0B0B0]">
        Recent Breakdowns
      </span>
    </div>
  );
};
